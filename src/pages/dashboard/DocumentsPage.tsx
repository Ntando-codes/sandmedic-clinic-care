import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Search, Eye, Download, Trash2, Loader2, FileText, File } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";

interface DocumentWithPatient {
  id: string;
  file_name: string;
  file_type: string;
  file_url: string;
  created_at: string | null;
  patient: {
    id: string;
    first_name: string;
    last_name: string;
  } | null;
}

export default function DocumentsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDocument, setSelectedDocument] = useState<DocumentWithPatient | null>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const queryClient = useQueryClient();

  const { data: documents, isLoading } = useQuery({
    queryKey: ["documents", searchQuery],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("documents")
        .select(`
          id,
          file_name,
          file_type,
          file_url,
          created_at,
          patients (
            id,
            first_name,
            last_name
          )
        `)
        .order("created_at", { ascending: false })
        .limit(100);

      if (error) throw error;

      let result = (data || []).map((doc) => ({
        ...doc,
        patient: doc.patients as { id: string; first_name: string; last_name: string } | null,
      })) as DocumentWithPatient[];

      if (searchQuery) {
        result = result.filter(
          (doc) =>
            doc.file_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            doc.patient?.first_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            doc.patient?.last_name.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      return result;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (documentId: string) => {
      const { error } = await supabase.from("documents").delete().eq("id", documentId);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
      toast({ title: "Document deleted" });
    },
    onError: (error) => {
      toast({
        title: "Error deleting document",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleView = (doc: DocumentWithPatient) => {
    setSelectedDocument(doc);
    setIsViewerOpen(true);
  };

  const handleDownload = (doc: DocumentWithPatient) => {
    window.open(doc.file_url, "_blank");
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.includes("pdf")) {
      return <FileText className="h-4 w-4 text-red-500" />;
    }
    return <File className="h-4 w-4 text-blue-500" />;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Documents</h1>
          <p className="text-muted-foreground">
            View and manage patient documents and forms
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by file name or patient..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : documents && documents.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>File</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Uploaded</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {documents.map((doc) => (
                      <TableRow key={doc.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getFileIcon(doc.file_type)}
                            <span className="font-medium">{doc.file_name}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {doc.patient ? (
                            `${doc.patient.first_name} ${doc.patient.last_name}`
                          ) : (
                            <span className="text-muted-foreground">Unknown</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{doc.file_type}</Badge>
                        </TableCell>
                        <TableCell>
                          {doc.created_at
                            ? format(new Date(doc.created_at), "dd MMM yyyy HH:mm")
                            : "-"}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleView(doc)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDownload(doc)}
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => deleteMutation.mutate(doc.id)}
                              disabled={deleteMutation.isPending}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No documents found</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Document Viewer Dialog */}
        <Dialog open={isViewerOpen} onOpenChange={setIsViewerOpen}>
          <DialogContent className="max-w-4xl h-[80vh]">
            <DialogHeader>
              <DialogTitle>{selectedDocument?.file_name}</DialogTitle>
            </DialogHeader>
            <div className="flex-1 min-h-0">
              {selectedDocument && (
                <iframe
                  src={selectedDocument.file_url}
                  className="w-full h-full rounded-lg border"
                  title={selectedDocument.file_name}
                />
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
