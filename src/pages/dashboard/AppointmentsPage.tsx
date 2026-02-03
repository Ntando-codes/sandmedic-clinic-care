import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Loader2, Clock, Check, X, UserCheck, AlertCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { getUserFriendlyError, logErrorForDebugging } from "@/lib/errorMessages";
import { format } from "date-fns";
import { AppointmentFormDialog } from "@/components/dashboard/AppointmentFormDialog";
import type { Database } from "@/integrations/supabase/types";

type AppointmentStatus = Database["public"]["Enums"]["appointment_status"];
type DepartmentType = Database["public"]["Enums"]["department_type"];

interface AppointmentWithPatient {
  id: string;
  appointment_date: string;
  appointment_time: string;
  service_name: string;
  department: DepartmentType;
  status: AppointmentStatus | null;
  notes: string | null;
  patient: {
    id: string;
    first_name: string;
    last_name: string;
    phone: string;
  } | null;
}

const statusColors: Record<string, string> = {
  booked: "bg-muted text-muted-foreground",
  pending_confirmation: "bg-amber-100 text-amber-800",
  confirmed: "bg-blue-100 text-blue-800",
  arrived: "bg-green-100 text-green-800",
  completed: "bg-emerald-100 text-emerald-800",
  no_show: "bg-red-100 text-red-800",
  cancelled: "bg-gray-100 text-gray-600",
};

const departmentColors: Record<string, string> = {
  general: "bg-blue-100 text-blue-800",
  skincare: "bg-pink-100 text-pink-800",
  iv_drip: "bg-green-100 text-green-800",
};

export default function AppointmentsPage() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [departmentFilter, setDepartmentFilter] = useState<string>("all");
  const [isFormOpen, setIsFormOpen] = useState(false);

  const queryClient = useQueryClient();

  const { data: appointments, isLoading } = useQuery({
    queryKey: ["appointments", format(selectedDate, "yyyy-MM-dd"), statusFilter, departmentFilter],
    queryFn: async () => {
      let query = supabase
        .from("appointments")
        .select(`
          id,
          appointment_date,
          appointment_time,
          service_name,
          department,
          status,
          notes,
          patients (
            id,
            first_name,
            last_name,
            phone
          )
        `)
        .eq("appointment_date", format(selectedDate, "yyyy-MM-dd"))
        .order("appointment_time", { ascending: true });

      if (statusFilter !== "all") {
        query = query.eq("status", statusFilter as AppointmentStatus);
      }

      if (departmentFilter !== "all") {
        query = query.eq("department", departmentFilter as DepartmentType);
      }

      const { data, error } = await query;
      if (error) throw error;

      return (data || []).map((apt) => ({
        ...apt,
        patient: apt.patients as { id: string; first_name: string; last_name: string; phone: string } | null,
      })) as AppointmentWithPatient[];
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: AppointmentStatus }) => {
      const updates: Record<string, unknown> = { status };
      
      if (status === "confirmed") {
        updates.confirmed_at = new Date().toISOString();
      } else if (status === "arrived") {
        updates.arrived_at = new Date().toISOString();
      } else if (status === "completed") {
        updates.completed_at = new Date().toISOString();
      }

      const { error } = await supabase
        .from("appointments")
        .update(updates)
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      toast({ title: "Appointment status updated" });
    },
    onError: (error) => {
      logErrorForDebugging("AppointmentsPage.updateStatus", error);
      toast({
        title: "Error updating appointment",
        description: getUserFriendlyError(error),
        variant: "destructive",
      });
    },
  });

  const getNextStatus = (currentStatus: AppointmentStatus | null): AppointmentStatus | null => {
    const flow: Record<string, AppointmentStatus> = {
      booked: "confirmed",
      pending_confirmation: "confirmed",
      confirmed: "arrived",
      arrived: "completed",
    };
    return flow[currentStatus || "booked"] || null;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Appointments</h1>
            <p className="text-muted-foreground">
              Schedule and manage patient appointments
            </p>
          </div>
          <Button onClick={() => setIsFormOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Appointment
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          {/* Calendar Sidebar */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Select Date</CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
                className="rounded-md border"
              />
            </CardContent>
          </Card>

          {/* Appointments List */}
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <CardTitle className="text-lg">
                  {format(selectedDate, "EEEE, MMMM d, yyyy")}
                </CardTitle>
                <div className="flex gap-2">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="booked">Booked</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="arrived">Arrived</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="no_show">No Show</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      <SelectItem value="general">General</SelectItem>
                      <SelectItem value="skincare">Skincare</SelectItem>
                      <SelectItem value="iv_drip">IV Drip</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : appointments && appointments.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Time</TableHead>
                        <TableHead>Patient</TableHead>
                        <TableHead>Service</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {appointments.map((apt) => {
                        const nextStatus = getNextStatus(apt.status);
                        return (
                          <TableRow key={apt.id}>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium">
                                  {apt.appointment_time.slice(0, 5)}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              {apt.patient ? (
                                <div>
                                  <p className="font-medium">
                                    {apt.patient.first_name} {apt.patient.last_name}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {apt.patient.phone}
                                  </p>
                                </div>
                              ) : (
                                <span className="text-muted-foreground">Unknown</span>
                              )}
                            </TableCell>
                            <TableCell>{apt.service_name}</TableCell>
                            <TableCell>
                              <Badge className={departmentColors[apt.department]}>
                                {apt.department.replace("_", " ")}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge className={statusColors[apt.status || "booked"]}>
                                {(apt.status || "booked").replace("_", " ")}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-1">
                                {nextStatus && (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                      updateStatusMutation.mutate({
                                        id: apt.id,
                                        status: nextStatus,
                                      })
                                    }
                                    disabled={updateStatusMutation.isPending}
                                  >
                                    {nextStatus === "confirmed" && <Check className="h-3 w-3 mr-1" />}
                                    {nextStatus === "arrived" && <UserCheck className="h-3 w-3 mr-1" />}
                                    {nextStatus === "completed" && <Check className="h-3 w-3 mr-1" />}
                                    {nextStatus.replace("_", " ")}
                                  </Button>
                                )}
                                {apt.status !== "cancelled" && apt.status !== "no_show" && apt.status !== "completed" && (
                                  <>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() =>
                                        updateStatusMutation.mutate({
                                          id: apt.id,
                                          status: "no_show",
                                        })
                                      }
                                    >
                                      <AlertCircle className="h-3 w-3 mr-1" />
                                      No Show
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() =>
                                        updateStatusMutation.mutate({
                                          id: apt.id,
                                          status: "cancelled",
                                        })
                                      }
                                    >
                                      <X className="h-3 w-3 mr-1" />
                                      Cancel
                                    </Button>
                                  </>
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <p>No appointments for this date</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <AppointmentFormDialog open={isFormOpen} onOpenChange={setIsFormOpen} />
      </div>
    </DashboardLayout>
  );
}
