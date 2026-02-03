import { useState, useEffect } from "react";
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
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search, Eye, Download, Trash2, Loader2, FileText, File, User, Phone, Mail, Calendar, MapPin, Heart, Users } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { getUserFriendlyError, logErrorForDebugging } from "@/lib/errorMessages";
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
    phone: string;
    email: string | null;
    id_number: string | null;
    date_of_birth: string | null;
    gender: string | null;
    address: string | null;
    title: string | null;
    occupation: string | null;
    home_language: string | null;
    marital_status: string | null;
    tel_home: string | null;
    tel_business: string | null;
    medical_aid_name: string | null;
    medical_aid_number: string | null;
    medical_aid_member_name: string | null;
    medical_aid_member_id: string | null;
    medical_aid_tel_home: string | null;
    medical_aid_tel_business: string | null;
    medical_aid_cell: string | null;
    emergency_contact_name: string | null;
    emergency_contact_phone: string | null;
    emergency_contact_relationship: string | null;
    emergency_contact_address: string | null;
    emergency_contact_code: string | null;
    emergency_contact_tel_home: string | null;
    emergency_contact_tel_business: string | null;
    account_holder_name: string | null;
    account_holder_id: string | null;
    account_holder_phone: string | null;
    account_holder_title: string | null;
    account_holder_home_address: string | null;
    account_holder_home_code: string | null;
    account_holder_postal_address: string | null;
    account_holder_postal_code: string | null;
    account_holder_employer: string | null;
    account_holder_work_address: string | null;
    account_holder_work_code: string | null;
    account_holder_tel_home: string | null;
    account_holder_tel_business: string | null;
    account_holder_email: string | null;
    referred_by_name: string | null;
    referred_by_tel: string | null;
    family_members: any[] | null;
  } | null;
}

export default function DocumentsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDocument, setSelectedDocument] = useState<DocumentWithPatient | null>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState<DocumentWithPatient | null>(null);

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
            last_name,
            phone,
            email,
            id_number,
            date_of_birth,
            gender,
            address,
            title,
            occupation,
            home_language,
            marital_status,
            tel_home,
            tel_business,
            medical_aid_name,
            medical_aid_number,
            medical_aid_member_name,
            medical_aid_member_id,
            medical_aid_tel_home,
            medical_aid_tel_business,
            medical_aid_cell,
            emergency_contact_name,
            emergency_contact_phone,
            emergency_contact_relationship,
            emergency_contact_address,
            emergency_contact_code,
            emergency_contact_tel_home,
            emergency_contact_tel_business,
            account_holder_name,
            account_holder_id,
            account_holder_phone,
            account_holder_title,
            account_holder_home_address,
            account_holder_home_code,
            account_holder_postal_address,
            account_holder_postal_code,
            account_holder_employer,
            account_holder_work_address,
            account_holder_work_code,
            account_holder_tel_home,
            account_holder_tel_business,
            account_holder_email,
            referred_by_name,
            referred_by_tel,
            family_members
          )
        `)
        .order("created_at", { ascending: false })
        .limit(100);

      if (error) throw error;

      let result = (data || []).map((doc: any) => ({
        ...doc,
        patient: doc.patients as DocumentWithPatient["patient"],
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

  // Realtime subscription for documents
  useEffect(() => {
    const channel = supabase
      .channel("documents-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "documents",
        },
        () => {
          queryClient.invalidateQueries({ queryKey: ["documents"] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  const deleteMutation = useMutation({
    mutationFn: async (documentId: string) => {
      const { error } = await supabase.from("documents").delete().eq("id", documentId);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
      toast({ title: "Document deleted successfully" });
      setDeleteDialogOpen(false);
      setDocumentToDelete(null);
    },
    onError: (error) => {
      logErrorForDebugging("DocumentsPage.delete", error);
      toast({
        title: "Error deleting document",
        description: getUserFriendlyError(error),
        variant: "destructive",
      });
    },
  });

  const handleView = (doc: DocumentWithPatient) => {
    setSelectedDocument(doc);
    setIsViewerOpen(true);
  };

  const handleViewDetails = (doc: DocumentWithPatient) => {
    setSelectedDocument(doc);
    setIsDetailOpen(true);
  };

  const handleDownload = (doc: DocumentWithPatient) => {
    window.open(doc.file_url, "_blank");
  };

  const handleDeleteClick = (doc: DocumentWithPatient) => {
    setDocumentToDelete(doc);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (documentToDelete) {
      deleteMutation.mutate(documentToDelete.id);
    }
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.includes("pdf")) {
      return <FileText className="h-4 w-4 text-red-500" />;
    }
    return <File className="h-4 w-4 text-blue-500" />;
  };

  const InfoRow = ({ label, value }: { label: string; value: string | null | undefined }) => {
    if (!value) return null;
    return (
      <div className="flex justify-between py-1.5 border-b border-border/50 last:border-0">
        <span className="text-muted-foreground text-sm">{label}</span>
        <span className="text-sm font-medium text-right max-w-[200px]">{value}</span>
      </div>
    );
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Documents</h1>
          <p className="text-muted-foreground">
            View and manage patient documents and medical forms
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
                            <button
                              onClick={() => handleViewDetails(doc)}
                              className="text-primary hover:underline"
                            >
                              {doc.patient.first_name} {doc.patient.last_name}
                            </button>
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
                              onClick={() => handleViewDetails(doc)}
                              title="View Details"
                            >
                              <User className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleView(doc)}
                              title="View PDF"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDownload(doc)}
                              title="Download"
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteClick(doc)}
                              disabled={deleteMutation.isPending}
                              title="Delete"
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

        {/* PDF Viewer Dialog */}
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

        {/* Full Medical Form Details Dialog */}
        <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Medical File / Mediese Lêer
              </DialogTitle>
              <DialogDescription>
                {selectedDocument?.patient
                  ? `${selectedDocument.patient.first_name} ${selectedDocument.patient.last_name}`
                  : "Patient details"}
              </DialogDescription>
            </DialogHeader>
            <ScrollArea className="max-h-[70vh] pr-4">
              {selectedDocument?.patient && (
                <div className="space-y-6">
                  {/* Section 1: Patient Details */}
                  <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2 text-primary">
                      <User className="h-4 w-4" />
                      1. Patient Details / Pasiënt Besonderhede
                    </h3>
                    <div className="bg-muted/50 rounded-lg p-4">
                      <InfoRow label="Surname / Van" value={selectedDocument.patient.last_name} />
                      <InfoRow label="First Names / Voorname" value={selectedDocument.patient.first_name} />
                      <InfoRow label="Title / Titel" value={selectedDocument.patient.title} />
                      <InfoRow
                        label="Date of Birth / Geboortedatum"
                        value={selectedDocument.patient.date_of_birth ? format(new Date(selectedDocument.patient.date_of_birth), "dd MMMM yyyy") : null}
                      />
                      <InfoRow label="I.D. Number / I.D. Nommer" value={selectedDocument.patient.id_number} />
                      <InfoRow label="Occupation / Beroep" value={selectedDocument.patient.occupation} />
                      <InfoRow label="Home Language / Huistaal" value={selectedDocument.patient.home_language} />
                      <InfoRow label="Marital Status / Huwelikstatus" value={selectedDocument.patient.marital_status} />
                      <InfoRow label="Tel. (H)" value={selectedDocument.patient.tel_home} />
                      <InfoRow label="Tel. (B)" value={selectedDocument.patient.tel_business} />
                      <InfoRow label="Cell / Sel" value={selectedDocument.patient.phone} />
                      <InfoRow label="E-mail / E-pos" value={selectedDocument.patient.email} />
                    </div>
                  </div>

                  {/* Section 2: Person Responsible for Account */}
                  {(selectedDocument.patient.account_holder_name || selectedDocument.patient.account_holder_id) && (
                    <div className="space-y-2">
                      <h3 className="font-semibold flex items-center gap-2 text-primary">
                        <MapPin className="h-4 w-4" />
                        2. Person Responsible for Account / Persoon Verantwoordelik vir Rekening
                      </h3>
                      <div className="bg-muted/50 rounded-lg p-4">
                        <InfoRow label="Name / Naam" value={selectedDocument.patient.account_holder_name} />
                        <InfoRow label="Title / Titel" value={selectedDocument.patient.account_holder_title} />
                        <InfoRow label="I.D. Number / I.D. Nommer" value={selectedDocument.patient.account_holder_id} />
                        <InfoRow label="Home Address / Woonadres" value={selectedDocument.patient.account_holder_home_address} />
                        <InfoRow label="Code / Kode" value={selectedDocument.patient.account_holder_home_code} />
                        <InfoRow label="Postal Address / Posadres" value={selectedDocument.patient.account_holder_postal_address} />
                        <InfoRow label="Code / Kode" value={selectedDocument.patient.account_holder_postal_code} />
                        <InfoRow label="Employer / Werkgewer" value={selectedDocument.patient.account_holder_employer} />
                        <InfoRow label="Work Address / Werksadres" value={selectedDocument.patient.account_holder_work_address} />
                        <InfoRow label="Code / Kode" value={selectedDocument.patient.account_holder_work_code} />
                        <InfoRow label="Tel. (H)" value={selectedDocument.patient.account_holder_tel_home} />
                        <InfoRow label="Tel. (B)" value={selectedDocument.patient.account_holder_tel_business} />
                        <InfoRow label="Cell / Sel" value={selectedDocument.patient.account_holder_phone} />
                        <InfoRow label="E-Mail / E-Pos" value={selectedDocument.patient.account_holder_email} />
                      </div>
                    </div>
                  )}

                  {/* Section 3: Medical Aid */}
                  {(selectedDocument.patient.medical_aid_name || selectedDocument.patient.medical_aid_number) && (
                    <div className="space-y-2">
                      <h3 className="font-semibold flex items-center gap-2 text-primary">
                        <Heart className="h-4 w-4" />
                        3. Medical Aid / Mediese Fonds
                      </h3>
                      <div className="bg-muted/50 rounded-lg p-4">
                        <InfoRow label="Name / Naam" value={selectedDocument.patient.medical_aid_name} />
                        <InfoRow label="Number / Nommer" value={selectedDocument.patient.medical_aid_number} />
                        <InfoRow label="Member's Name / Hooflid se Naam" value={selectedDocument.patient.medical_aid_member_name} />
                        <InfoRow label="I.D. No. / I.D. Nr." value={selectedDocument.patient.medical_aid_member_id} />
                        <InfoRow label="Tel. (H)" value={selectedDocument.patient.medical_aid_tel_home} />
                        <InfoRow label="Tel. (B)" value={selectedDocument.patient.medical_aid_tel_business} />
                        <InfoRow label="Cell / Sel" value={selectedDocument.patient.medical_aid_cell} />
                      </div>
                    </div>
                  )}

                  {/* Section 4: Nearest Family/Friend */}
                  {selectedDocument.patient.emergency_contact_name && (
                    <div className="space-y-2">
                      <h3 className="font-semibold flex items-center gap-2 text-primary">
                        <Phone className="h-4 w-4" />
                        4. Nearest Family / Friend / Naaste Familie / Vriend
                      </h3>
                      <div className="bg-muted/50 rounded-lg p-4">
                        <InfoRow label="Name / Naam" value={selectedDocument.patient.emergency_contact_name} />
                        <InfoRow label="Relationship / Verwantskap" value={selectedDocument.patient.emergency_contact_relationship} />
                        <InfoRow label="Address / Adres" value={selectedDocument.patient.emergency_contact_address} />
                        <InfoRow label="Code / Kode" value={selectedDocument.patient.emergency_contact_code} />
                        <InfoRow label="Tel. (H)" value={selectedDocument.patient.emergency_contact_tel_home} />
                        <InfoRow label="Tel. (B)" value={selectedDocument.patient.emergency_contact_tel_business} />
                        <InfoRow label="Cell / Sel" value={selectedDocument.patient.emergency_contact_phone} />
                      </div>
                    </div>
                  )}

                  {/* Section 5: Referred By */}
                  {selectedDocument.patient.referred_by_name && (
                    <div className="space-y-2">
                      <h3 className="font-semibold flex items-center gap-2 text-primary">
                        <Mail className="h-4 w-4" />
                        5. Referred By / Verwys Deur
                      </h3>
                      <div className="bg-muted/50 rounded-lg p-4">
                        <InfoRow label="Name / Naam" value={selectedDocument.patient.referred_by_name} />
                        <InfoRow label="Tel" value={selectedDocument.patient.referred_by_tel} />
                      </div>
                    </div>
                  )}

                  {/* Section 6: Family Details */}
                  {selectedDocument.patient.family_members && selectedDocument.patient.family_members.length > 0 && (
                    <div className="space-y-2">
                      <h3 className="font-semibold flex items-center gap-2 text-primary">
                        <Users className="h-4 w-4" />
                        6. Family Details / Familie Besonderhede
                      </h3>
                      <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                        {selectedDocument.patient.family_members.map((member: any, idx: number) => (
                          member.name && (
                            <div key={idx} className="border-b border-border/50 last:border-0 pb-2 last:pb-0">
                              <div className="font-medium text-sm">{member.name}</div>
                              <div className="text-xs text-muted-foreground space-x-2">
                                {member.dateOfBirth && (
                                  <span>DOB: {format(new Date(member.dateOfBirth), "dd/MM/yyyy")}</span>
                                )}
                                {member.allergies && <span>Allergies: {member.allergies}</span>}
                                {member.other && <span>Other: {member.other}</span>}
                              </div>
                            </div>
                          )
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Document Info */}
                  <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2 text-primary">
                      <Calendar className="h-4 w-4" />
                      Document Information
                    </h3>
                    <div className="bg-muted/50 rounded-lg p-4">
                      <InfoRow label="File Name" value={selectedDocument.file_name} />
                      <InfoRow label="File Type" value={selectedDocument.file_type} />
                      <InfoRow
                        label="Uploaded"
                        value={selectedDocument.created_at ? format(new Date(selectedDocument.created_at), "dd MMMM yyyy HH:mm") : null}
                      />
                    </div>
                  </div>
                </div>
              )}
            </ScrollArea>
            <DialogFooter className="gap-2">
              <Button variant="outline" onClick={() => setIsDetailOpen(false)}>
                Close
              </Button>
              {selectedDocument && (
                <>
                  <Button variant="outline" onClick={() => handleView(selectedDocument)}>
                    <Eye className="h-4 w-4 mr-2" />
                    View PDF
                  </Button>
                  <Button onClick={() => handleDownload(selectedDocument)}>
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Document?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete "{documentToDelete?.file_name}"? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmDelete}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {deleteMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Trash2 className="h-4 w-4 mr-2" />
                )}
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </DashboardLayout>
  );
}
