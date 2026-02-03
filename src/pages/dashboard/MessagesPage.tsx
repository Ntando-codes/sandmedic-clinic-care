import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Search, Send, Loader2, MessageSquare, Bot, User } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { getUserFriendlyError, logErrorForDebugging } from "@/lib/errorMessages";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface Conversation {
  patient_id: string;
  patient_name: string;
  last_message: string;
  last_message_time: string;
  unread_count: number;
}

interface Message {
  id: string;
  message_content: string;
  message_direction: string;
  message_type: string | null;
  sent_at: string;
  is_read: boolean;
}

export default function MessagesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  // Fetch conversation list (grouped by patient)
  const { data: conversations, isLoading: conversationsLoading } = useQuery({
    queryKey: ["conversations-list", searchQuery],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("conversations")
        .select(`
          patient_id,
          message_content,
          sent_at,
          is_read,
          patients (
            first_name,
            last_name
          )
        `)
        .order("sent_at", { ascending: false });

      if (error) throw error;

      // Group by patient and get latest message
      const grouped = (data || []).reduce((acc, msg) => {
        if (!acc[msg.patient_id]) {
          const patient = msg.patients as { first_name: string; last_name: string } | null;
          acc[msg.patient_id] = {
            patient_id: msg.patient_id,
            patient_name: patient ? `${patient.first_name} ${patient.last_name}` : "Unknown",
            last_message: msg.message_content,
            last_message_time: msg.sent_at || "",
            unread_count: 0,
          };
        }
        if (!msg.is_read) {
          acc[msg.patient_id].unread_count++;
        }
        return acc;
      }, {} as Record<string, Conversation>);

      let result = Object.values(grouped);

      if (searchQuery) {
        result = result.filter((c) =>
          c.patient_name.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      return result.sort(
        (a, b) => new Date(b.last_message_time).getTime() - new Date(a.last_message_time).getTime()
      );
    },
  });

  // Fetch messages for selected patient
  const { data: messages, isLoading: messagesLoading } = useQuery({
    queryKey: ["messages", selectedPatientId],
    queryFn: async () => {
      if (!selectedPatientId) return [];

      const { data, error } = await supabase
        .from("conversations")
        .select("*")
        .eq("patient_id", selectedPatientId)
        .order("sent_at", { ascending: true });

      if (error) throw error;
      return data as Message[];
    },
    enabled: !!selectedPatientId,
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      if (!selectedPatientId) throw new Error("No patient selected");

      const { error } = await supabase.from("conversations").insert({
        patient_id: selectedPatientId,
        message_content: content,
        message_direction: "outgoing",
        message_type: "text",
        is_read: true,
      });

      if (error) throw error;
    },
    onSuccess: () => {
      setNewMessage("");
      queryClient.invalidateQueries({ queryKey: ["messages", selectedPatientId] });
      queryClient.invalidateQueries({ queryKey: ["conversations-list"] });
    },
    onError: (error) => {
      logErrorForDebugging("MessagesPage.sendMessage", error);
      toast({
        title: "Failed to send message",
        description: getUserFriendlyError(error),
        variant: "destructive",
      });
    },
  });

  // Mark messages as read when viewing
  useEffect(() => {
    if (selectedPatientId && messages && messages.length > 0) {
      const unreadIds = messages.filter((m) => !m.is_read).map((m) => m.id);
      if (unreadIds.length > 0) {
        supabase
          .from("conversations")
          .update({ is_read: true })
          .in("id", unreadIds)
          .then(() => {
            queryClient.invalidateQueries({ queryKey: ["conversations-list"] });
          });
      }
    }
  }, [selectedPatientId, messages, queryClient]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    sendMessageMutation.mutate(newMessage.trim());
  };

  const selectedConversation = conversations?.find((c) => c.patient_id === selectedPatientId);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Messages</h1>
          <p className="text-muted-foreground">
            View and respond to patient messages
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[350px_1fr] h-[calc(100vh-220px)]">
          {/* Conversation List */}
          <Card className="flex flex-col">
            <CardHeader className="pb-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search patients..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent className="flex-1 p-0">
              {conversationsLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </div>
              ) : conversations && conversations.length > 0 ? (
                <ScrollArea className="h-full">
                  <div className="space-y-1 p-2">
                    {conversations.map((conv) => (
                      <button
                        key={conv.patient_id}
                        onClick={() => setSelectedPatientId(conv.patient_id)}
                        className={cn(
                          "w-full flex items-start gap-3 p-3 rounded-lg text-left transition-colors",
                          selectedPatientId === conv.patient_id
                            ? "bg-primary/10 border border-primary/20"
                            : "hover:bg-muted"
                        )}
                      >
                        <Avatar>
                          <AvatarFallback>
                            {conv.patient_name.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="font-medium truncate">{conv.patient_name}</p>
                            {conv.unread_count > 0 && (
                              <Badge variant="default" className="ml-2">
                                {conv.unread_count}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground truncate">
                            {conv.last_message}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {conv.last_message_time &&
                              format(new Date(conv.last_message_time), "MMM d, h:mm a")}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>No conversations yet</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Chat Area */}
          <Card className="flex flex-col">
            {selectedPatientId ? (
              <>
                <CardHeader className="border-b">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">
                        {selectedConversation?.patient_name.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    {selectedConversation?.patient_name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 p-0 flex flex-col">
                  <ScrollArea className="flex-1 p-4">
                    {messagesLoading ? (
                      <div className="flex justify-center py-8">
                        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                      </div>
                    ) : messages && messages.length > 0 ? (
                      <div className="space-y-4">
                        {messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={cn(
                              "flex gap-2",
                              msg.message_direction === "outgoing" ? "justify-end" : "justify-start"
                            )}
                          >
                            {msg.message_direction === "incoming" && (
                              <Avatar className="h-8 w-8">
                                <AvatarFallback>
                                  <User className="h-4 w-4" />
                                </AvatarFallback>
                              </Avatar>
                            )}
                            <div
                              className={cn(
                                "max-w-[70%] rounded-lg px-4 py-2",
                                msg.message_direction === "outgoing"
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-muted"
                              )}
                            >
                              <p className="text-sm">{msg.message_content}</p>
                              <p
                                className={cn(
                                  "text-xs mt-1",
                                  msg.message_direction === "outgoing"
                                    ? "text-primary-foreground/70"
                                    : "text-muted-foreground"
                                )}
                              >
                                {msg.sent_at && format(new Date(msg.sent_at), "h:mm a")}
                              </p>
                            </div>
                            {msg.message_direction === "outgoing" && (
                              <Avatar className="h-8 w-8">
                                <AvatarFallback>
                                  <Bot className="h-4 w-4" />
                                </AvatarFallback>
                              </Avatar>
                            )}
                          </div>
                        ))}
                        <div ref={messagesEndRef} />
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <p>No messages yet. Start the conversation!</p>
                      </div>
                    )}
                  </ScrollArea>
                  <div className="p-4 border-t">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSendMessage();
                      }}
                      className="flex gap-2"
                    >
                      <Input
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        className="flex-1"
                      />
                      <Button
                        type="submit"
                        disabled={!newMessage.trim() || sendMessageMutation.isPending}
                      >
                        {sendMessageMutation.isPending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Send className="h-4 w-4" />
                        )}
                      </Button>
                    </form>
                  </div>
                </CardContent>
              </>
            ) : (
              <CardContent className="flex-1 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>Select a conversation to view messages</p>
                </div>
              </CardContent>
            )}
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
