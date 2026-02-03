import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Plus, Eye, Edit, Archive, Loader2, Phone, Mail, AlertTriangle } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { PatientFormDialog } from "@/components/dashboard/PatientFormDialog";
import { PatientDetailDialog } from "@/components/dashboard/PatientDetailDialog";
import { useAuditLog } from "@/hooks/useAuditLog";
import type { Tables } from "@/integrations/supabase/types";

type Patient = Tables<"patients">;

export default function PatientsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);

  const queryClient = useQueryClient();
  const { logEvent } = useAuditLog();

  // Sanitize search query to prevent ILIKE pattern injection and DoS
  const sanitizeSearchQuery = (query: string): string => {
    // Remove special ILIKE characters: %, _, and PostgREST filter separators: ,, .
    // Limit to 100 characters to prevent expensive queries
    return query.replace(/[%_,\\.]/g, '').trim().slice(0, 100);
  };

  const { data: patients, isLoading } = useQuery({
    queryKey: ["patients", searchQuery],
    queryFn: async () => {
      let query = supabase
        .from("patients")
        .select("*")
        .eq("is_archived", false)
        .order("created_at", { ascending: false });

      if (searchQuery) {
        const sanitized = sanitizeSearchQuery(searchQuery);
        if (sanitized) {
          query = query.or(
            `first_name.ilike.%${sanitized}%,last_name.ilike.%${sanitized}%,phone.ilike.%${sanitized}%,email.ilike.%${sanitized}%`
          );
        }
      }

      const { data, error } = await query.limit(100);
      if (error) throw error;
      return data;
    },
  });

  const archiveMutation = useMutation({
    mutationFn: async (patientId: string) => {
      const { error } = await supabase
        .from("patients")
        .update({ is_archived: true })
        .eq("id", patientId);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["patients"] });
      toast({ title: "Patient archived successfully" });
    },
    onError: (error) => {
      toast({
        title: "Error archiving patient",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleViewPatient = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsDetailOpen(true);
    // Log patient record access
    logEvent({
      action: "view_patient",
      tableName: "patients",
      recordId: patient.id,
      details: { patient_name: `${patient.first_name} ${patient.last_name}` },
    });
  };

  const handleEditPatient = (patient: Patient) => {
    setEditingPatient(patient);
    setIsFormOpen(true);
    // Log patient edit access
    logEvent({
      action: "edit_patient",
      tableName: "patients",
      recordId: patient.id,
      details: { patient_name: `${patient.first_name} ${patient.last_name}` },
    });
  };

  const handleAddNew = () => {
    setEditingPatient(null);
    setIsFormOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Patients</h1>
            <p className="text-muted-foreground">
              Manage patient records and medical information
            </p>
          </div>
          <Button onClick={handleAddNew}>
            <Plus className="h-4 w-4 mr-2" />
            Add Patient
          </Button>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, phone, or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : patients && patients.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Medical Aid</TableHead>
                      <TableHead>Alerts</TableHead>
                      <TableHead>Registered</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {patients.map((patient) => (
                      <TableRow key={patient.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">
                              {patient.first_name} {patient.last_name}
                            </p>
                            {patient.id_number && (
                              <p className="text-xs text-muted-foreground">
                                ID: {patient.id_number}
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm">
                              <Phone className="h-3 w-3" />
                              {patient.phone}
                            </div>
                            {patient.email && (
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Mail className="h-3 w-3" />
                                {patient.email}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          {patient.medical_aid_name ? (
                            <div>
                              <p className="text-sm">{patient.medical_aid_name}</p>
                              {patient.medical_aid_number && (
                                <p className="text-xs text-muted-foreground">
                                  #{patient.medical_aid_number}
                                </p>
                              )}
                            </div>
                          ) : (
                            <span className="text-muted-foreground text-sm">Private</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {(patient.allergies && patient.allergies.length > 0) ||
                          (patient.chronic_conditions && patient.chronic_conditions.length > 0) ? (
                            <Badge variant="destructive" className="gap-1">
                              <AlertTriangle className="h-3 w-3" />
                              Health Alert
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground text-sm">None</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {patient.created_at
                            ? format(new Date(patient.created_at), "dd MMM yyyy")
                            : "-"}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleViewPatient(patient)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEditPatient(patient)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => archiveMutation.mutate(patient.id)}
                              disabled={archiveMutation.isPending}
                            >
                              <Archive className="h-4 w-4" />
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
                <p>No patients found</p>
              </div>
            )}
          </CardContent>
        </Card>

        <PatientFormDialog
          open={isFormOpen}
          onOpenChange={setIsFormOpen}
          patient={editingPatient}
        />

        <PatientDetailDialog
          open={isDetailOpen}
          onOpenChange={setIsDetailOpen}
          patient={selectedPatient}
        />
      </div>
    </DashboardLayout>
  );
}
