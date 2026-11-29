import { useState, useEffect, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AlertCircle, CheckCircle2, Eye, FileText, Loader2, Search } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { getUserFriendlyError, logErrorForDebugging } from "@/lib/errorMessages";
import { cellphoneSearchPatterns, findPatientsByCellphone } from "@/lib/patientPhone";
import type { Tables } from "@/integrations/supabase/types";

type Patient = Tables<"patients">;
type PatientDocument = Pick<Tables<"documents">, "id" | "file_name" | "file_type" | "file_url" | "created_at">;

const emptyFormData = {
  first_name: "",
  last_name: "",
  phone: "",
  email: "",
  id_number: "",
  date_of_birth: "",
  gender: "",
  address: "",
  medical_aid_name: "",
  medical_aid_number: "",
  medical_aid_plan: "",
  emergency_contact_name: "",
  emergency_contact_phone: "",
  emergency_contact_relationship: "",
  notes: "",
};

const duplicatePatientMessage = "A patient with this cellphone number already exists. Search for their record instead.";

function patientToFormData(patient: Patient) {
  return {
    first_name: patient.first_name || "",
    last_name: patient.last_name || "",
    phone: patient.phone || "",
    email: patient.email || "",
    id_number: patient.id_number || "",
    date_of_birth: patient.date_of_birth || "",
    gender: patient.gender || "",
    address: patient.address || "",
    medical_aid_name: patient.medical_aid_name || "",
    medical_aid_number: patient.medical_aid_number || "",
    medical_aid_plan: patient.medical_aid_plan || "",
    emergency_contact_name: patient.emergency_contact_name || "",
    emergency_contact_phone: patient.emergency_contact_phone || "",
    emergency_contact_relationship: patient.emergency_contact_relationship || "",
    notes: patient.notes || "",
  };
}

async function searchPatientsByCellphone(phone: string): Promise<Patient[]> {
  const patterns = cellphoneSearchPatterns(phone);
  if (patterns.length === 0) return [];

  const { data, error } = await supabase
    .from("patients")
    .select("*")
    .or(patterns.map((pattern) => `phone.ilike.${pattern}`).join(","))
    .limit(100);

  if (error) throw error;
  return findPatientsByCellphone(data || [], phone);
}

interface PatientFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  patient: Patient | null;
}

export function PatientFormDialog({ open, onOpenChange, patient }: PatientFormDialogProps) {
  const queryClient = useQueryClient();
  const isEditing = !!patient;
  const lookupSequence = useRef(0);
  const [formData, setFormData] = useState(emptyFormData);
  const [phoneLookup, setPhoneLookup] = useState("");
  const [lookupAttempt, setLookupAttempt] = useState(0);
  const [lookupStatus, setLookupStatus] = useState<"idle" | "searching" | "no-match" | "multiple" | "matched" | "error">("idle");
  const [lookupResults, setLookupResults] = useState<Patient[]>([]);
  const [lookupError, setLookupError] = useState("");
  const [matchedPatient, setMatchedPatient] = useState<Patient | null>(null);
  const [existingDocuments, setExistingDocuments] = useState<PatientDocument[]>([]);
  const [isLoadingDocuments, setIsLoadingDocuments] = useState(false);
  const [viewingDocument, setViewingDocument] = useState<PatientDocument | null>(null);

  useEffect(() => {
    if (!open) return;

    lookupSequence.current += 1;
    setPhoneLookup("");
    setLookupAttempt(0);
    setLookupStatus("idle");
    setLookupResults([]);
    setLookupError("");
    setMatchedPatient(null);
    setExistingDocuments([]);
    setIsLoadingDocuments(false);
    setViewingDocument(null);
    setFormData(patient ? patientToFormData(patient) : emptyFormData);
  }, [patient, open]);

  const selectExistingPatient = async (existingPatient: Patient) => {
    const requestId = lookupSequence.current;
    setMatchedPatient(existingPatient);
    setFormData(patientToFormData(existingPatient));
    setLookupStatus("matched");
    setLookupError("");
    setExistingDocuments([]);
    setIsLoadingDocuments(true);

    const { data, error } = await supabase
      .from("documents")
      .select("id, file_name, file_type, file_url, created_at")
      .eq("patient_id", existingPatient.id)
      .order("created_at", { ascending: false });

    if (requestId !== lookupSequence.current) return;

    if (error) {
      logErrorForDebugging("PatientFormDialog.lookupDocuments", error);
      toast({
        title: "Could not load patient files",
        description: getUserFriendlyError(error),
        variant: "destructive",
      });
    } else {
      setExistingDocuments(data || []);
    }
    setIsLoadingDocuments(false);
  };

  useEffect(() => {
    if (!open || isEditing) return;

    const digits = phoneLookup.replace(/\D/g, "");
    if (digits.length < 7) {
      setLookupStatus("idle");
      setIsLoadingDocuments(false);
      return;
    }

    const requestId = ++lookupSequence.current;
    setLookupStatus("searching");
    setLookupError("");
    const timeout = window.setTimeout(async () => {
      try {
        const results = await searchPatientsByCellphone(phoneLookup);
        if (requestId !== lookupSequence.current) return;

        setLookupResults(results);
        if (results.length === 0) {
          setLookupStatus("no-match");
          setMatchedPatient(null);
          setExistingDocuments([]);
          setFormData({ ...emptyFormData, phone: phoneLookup.trim() });
        } else if (results.length === 1) {
          await selectExistingPatient(results[0]);
        } else {
          setLookupStatus("multiple");
          setMatchedPatient(null);
          setExistingDocuments([]);
          setFormData(emptyFormData);
        }
      } catch (error) {
        if (requestId !== lookupSequence.current) return;
        logErrorForDebugging("PatientFormDialog.lookupPatient", error);
        setLookupStatus("error");
        setLookupError(getUserFriendlyError(error));
      }
    }, lookupAttempt > 0 ? 0 : 450);

    return () => {
      window.clearTimeout(timeout);
      lookupSequence.current += 1;
    };
  }, [phoneLookup, open, isEditing, lookupAttempt]);

  const handleLookupChange = (value: string) => {
    lookupSequence.current += 1;
    setPhoneLookup(value);
    setLookupStatus("idle");
    setLookupResults([]);
    setLookupError("");
    setMatchedPatient(null);
    setExistingDocuments([]);
    setFormData(emptyFormData);
  };

  const mutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const payload = {
        ...data,
        email: data.email || null,
        id_number: data.id_number || null,
        date_of_birth: data.date_of_birth || null,
        gender: data.gender || null,
        address: data.address || null,
        medical_aid_name: data.medical_aid_name || null,
        medical_aid_number: data.medical_aid_number || null,
        medical_aid_plan: data.medical_aid_plan || null,
        emergency_contact_name: data.emergency_contact_name || null,
        emergency_contact_phone: data.emergency_contact_phone || null,
        emergency_contact_relationship: data.emergency_contact_relationship || null,
        notes: data.notes || null,
      };

      const existingPatientId = patient?.id ?? matchedPatient?.id ?? null;
      const possibleMatches = await searchPatientsByCellphone(data.phone);
      if (possibleMatches.some((match) => match.id !== existingPatientId)) {
        throw new Error(duplicatePatientMessage);
      }

      if (existingPatientId) {
        const { error } = await supabase
          .from("patients")
          .update(payload)
          .eq("id", existingPatientId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("patients").insert(payload);
        if (error) throw error;
      }

      return existingPatientId ? "updated" : "created";
    },
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["patients"] });
      queryClient.invalidateQueries({ queryKey: ["patients-select"] });
      toast({ title: result === "updated" ? "Patient updated" : "Patient added" });
      onOpenChange(false);
    },
    onError: (error) => {
      logErrorForDebugging("PatientFormDialog.save", error);
      toast({
        title: "Error saving patient",
        description: error instanceof Error && error.message === duplicatePatientMessage
          ? duplicatePatientMessage
          : getUserFriendlyError(error),
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.first_name || !formData.last_name || !formData.phone) {
      toast({
        title: "Please fill required fields",
        description: "First name, last name, and phone are required",
        variant: "destructive",
      });
      return;
    }

    mutation.mutate(formData);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{isEditing ? "Edit Patient" : matchedPatient ? "Existing Patient Record" : "Add New Patient"}</DialogTitle>
          </DialogHeader>

          {!isEditing && (
            <div className="space-y-2 rounded-md border p-4">
              <Label htmlFor="patient-cellphone-lookup">Find an existing patient by cellphone</Label>
              <div className="flex gap-2">
                <Input
                  id="patient-cellphone-lookup"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="Enter cellphone number"
                  value={phoneLookup}
                  onChange={(event) => handleLookupChange(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      setLookupAttempt((attempt) => attempt + 1);
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setLookupAttempt((attempt) => attempt + 1)}
                  disabled={phoneLookup.replace(/\D/g, "").length < 7 || lookupStatus === "searching"}
                >
                  {lookupStatus === "searching" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                  <span className="ml-2">Search</span>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Existing records are checked automatically as you enter the number.
              </p>
              {lookupStatus === "searching" && (
                <p className="flex items-center gap-2 text-sm text-muted-foreground" role="status">
                  <Loader2 className="h-4 w-4 animate-spin" /> Checking patient records…
                </p>
              )}
              {lookupStatus === "no-match" && (
                <p className="flex items-center gap-2 text-sm text-muted-foreground" role="status">
                  <CheckCircle2 className="h-4 w-4" /> No existing patient found. Register a new patient below.
                </p>
              )}
              {lookupStatus === "error" && (
                <p className="flex items-center gap-2 text-sm text-destructive" role="alert">
                  <AlertCircle className="h-4 w-4" /> {lookupError || "Patient search failed. Please try again."}
                </p>
              )}
            </div>
          )}

          {!isEditing && lookupStatus === "multiple" && (
            <div className="space-y-3 rounded-md border p-4">
              <div>
                <p className="font-medium">Multiple existing records found</p>
                <p className="text-sm text-muted-foreground">Select the correct patient record. A new record cannot be added for this cellphone number.</p>
              </div>
              {lookupResults.map((result) => (
                <div key={result.id} className="flex flex-wrap items-center justify-between gap-3 border-t pt-3">
                  <div>
                    <p className="font-medium">{result.first_name} {result.last_name}</p>
                    <p className="text-sm text-muted-foreground">{result.phone}{result.email ? ` · ${result.email}` : ""}</p>
                  </div>
                  <Button type="button" variant="outline" onClick={() => void selectExistingPatient(result)}>
                    <Eye className="mr-2 h-4 w-4" /> Open record
                  </Button>
                </div>
              ))}
            </div>
          )}

          {!isEditing && matchedPatient && (
            <div className="space-y-4 rounded-md border border-primary/30 bg-muted/30 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{matchedPatient.first_name} {matchedPatient.last_name}</p>
                  <p className="text-sm text-muted-foreground">Cell / Sel: {matchedPatient.phone}</p>
                </div>
                <CheckCircle2 className="h-5 w-5 text-primary" aria-label="Existing patient" />
              </div>
              <div className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                {matchedPatient.email && <p><span className="text-muted-foreground">Email: </span>{matchedPatient.email}</p>}
                {matchedPatient.date_of_birth && <p><span className="text-muted-foreground">Date of birth: </span>{matchedPatient.date_of_birth}</p>}
                {matchedPatient.id_number && <p><span className="text-muted-foreground">ID number: </span>{matchedPatient.id_number}</p>}
                {matchedPatient.gender && <p><span className="text-muted-foreground">Gender: </span>{matchedPatient.gender}</p>}
                {matchedPatient.address && <p className="sm:col-span-2"><span className="text-muted-foreground">Address: </span>{matchedPatient.address}</p>}
                {matchedPatient.medical_aid_name && <p><span className="text-muted-foreground">Medical aid: </span>{matchedPatient.medical_aid_name}{matchedPatient.medical_aid_number ? ` · ${matchedPatient.medical_aid_number}` : ""}</p>}
                {matchedPatient.emergency_contact_name && <p><span className="text-muted-foreground">Emergency contact: </span>{matchedPatient.emergency_contact_name}{matchedPatient.emergency_contact_phone ? ` · ${matchedPatient.emergency_contact_phone}` : ""}</p>}
                {matchedPatient.allergies && matchedPatient.allergies.length > 0 && <p className="sm:col-span-2"><span className="text-muted-foreground">Allergies: </span>{matchedPatient.allergies.join(", ")}</p>}
                {matchedPatient.chronic_conditions && matchedPatient.chronic_conditions.length > 0 && <p className="sm:col-span-2"><span className="text-muted-foreground">Chronic conditions: </span>{matchedPatient.chronic_conditions.join(", ")}</p>}
              </div>
              <div className="border-t pt-3">
                <p className="mb-2 flex items-center gap-2 text-sm font-medium"><FileText className="h-4 w-4" /> Patient files</p>
                {isLoadingDocuments ? (
                  <p className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Loading files…</p>
                ) : existingDocuments.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {existingDocuments.map((document) => (
                      <Button key={document.id} type="button" variant="outline" size="sm" onClick={() => setViewingDocument(document)}>
                        <Eye className="mr-2 h-4 w-4" /> {document.file_name}
                      </Button>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No files are attached to this patient record.</p>
                )}
              </div>
              <p className="text-xs text-muted-foreground">This record is loaded below. Saving updates it instead of creating a duplicate.</p>
            </div>
          )}

          {(isEditing || lookupStatus === "no-match" || matchedPatient) && (
          <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Info */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm text-muted-foreground">Personal Information</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="first_name">First Name *</Label>
                <Input
                  id="first_name"
                  value={formData.first_name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, first_name: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="last_name">Last Name *</Label>
                <Input
                  id="last_name"
                  value={formData.last_name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, last_name: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="id_number">ID Number</Label>
                <Input
                  id="id_number"
                  value={formData.id_number}
                  onChange={(e) => setFormData((prev) => ({ ...prev, id_number: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date_of_birth">Date of Birth</Label>
                <Input
                  id="date_of_birth"
                  type="date"
                  value={formData.date_of_birth}
                  onChange={(e) => setFormData((prev) => ({ ...prev, date_of_birth: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select
                  value={formData.gender}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, gender: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => setFormData((prev) => ({ ...prev, address: e.target.value }))}
                rows={2}
              />
            </div>
          </div>

          {/* Medical Aid */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm text-muted-foreground">Medical Aid</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="medical_aid_name">Medical Aid Name</Label>
                <Input
                  id="medical_aid_name"
                  value={formData.medical_aid_name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, medical_aid_name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="medical_aid_number">Member Number</Label>
                <Input
                  id="medical_aid_number"
                  value={formData.medical_aid_number}
                  onChange={(e) => setFormData((prev) => ({ ...prev, medical_aid_number: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="medical_aid_plan">Plan</Label>
                <Input
                  id="medical_aid_plan"
                  value={formData.medical_aid_plan}
                  onChange={(e) => setFormData((prev) => ({ ...prev, medical_aid_plan: e.target.value }))}
                />
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm text-muted-foreground">Emergency Contact</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="emergency_contact_name">Name</Label>
                <Input
                  id="emergency_contact_name"
                  value={formData.emergency_contact_name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, emergency_contact_name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergency_contact_phone">Phone</Label>
                <Input
                  id="emergency_contact_phone"
                  type="tel"
                  value={formData.emergency_contact_phone}
                  onChange={(e) => setFormData((prev) => ({ ...prev, emergency_contact_phone: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergency_contact_relationship">Relationship</Label>
                <Input
                  id="emergency_contact_relationship"
                  value={formData.emergency_contact_relationship}
                  onChange={(e) => setFormData((prev) => ({ ...prev, emergency_contact_relationship: e.target.value }))}
                />
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
              {isEditing || matchedPatient ? "Update" : "Register"} Patient
            </Button>
          </div>
          </form>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewingDocument} onOpenChange={(isOpen) => !isOpen && setViewingDocument(null)}>
        <DialogContent className="flex h-[85vh] max-w-6xl flex-col">
          <DialogHeader>
            <DialogTitle>{viewingDocument?.file_name || "Patient file"}</DialogTitle>
          </DialogHeader>
          <div className="min-h-0 flex-1">
            {viewingDocument && (
              <iframe
                src={viewingDocument.file_url}
                title={viewingDocument.file_name}
                className="h-full w-full rounded-md border"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
