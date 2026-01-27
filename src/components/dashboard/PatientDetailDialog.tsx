import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Phone, Mail, MapPin, Heart, AlertTriangle, User, Calendar, Shield } from "lucide-react";
import { format } from "date-fns";
import type { Tables } from "@/integrations/supabase/types";

type Patient = Tables<"patients">;

interface PatientDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  patient: Patient | null;
}

export function PatientDetailDialog({ open, onOpenChange, patient }: PatientDetailDialogProps) {
  if (!patient) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            {patient.first_name} {patient.last_name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Health Alerts */}
          {((patient.allergies && patient.allergies.length > 0) ||
            (patient.chronic_conditions && patient.chronic_conditions.length > 0)) && (
            <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <div className="flex items-center gap-2 text-destructive font-medium mb-2">
                <AlertTriangle className="h-4 w-4" />
                Health Alerts
              </div>
              <div className="space-y-2">
                {patient.allergies && patient.allergies.length > 0 && (
                  <div>
                    <span className="text-sm font-medium">Allergies: </span>
                    <span className="text-sm">{patient.allergies.join(", ")}</span>
                  </div>
                )}
                {patient.chronic_conditions && patient.chronic_conditions.length > 0 && (
                  <div>
                    <span className="text-sm font-medium">Chronic Conditions: </span>
                    <span className="text-sm">{patient.chronic_conditions.join(", ")}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Personal Information */}
          <div>
            <h3 className="font-medium text-sm text-muted-foreground mb-3">Personal Information</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{patient.phone}</span>
              </div>
              {patient.email && (
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{patient.email}</span>
                </div>
              )}
              {patient.date_of_birth && (
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>{format(new Date(patient.date_of_birth), "dd MMMM yyyy")}</span>
                </div>
              )}
              {patient.gender && (
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span>{patient.gender}</span>
                </div>
              )}
              {patient.id_number && (
                <div className="sm:col-span-2">
                  <span className="text-sm text-muted-foreground">ID Number: </span>
                  <span>{patient.id_number}</span>
                </div>
              )}
              {patient.address && (
                <div className="sm:col-span-2 flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <span>{patient.address}</span>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Medical Aid */}
          <div>
            <h3 className="font-medium text-sm text-muted-foreground mb-3 flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Medical Aid
            </h3>
            {patient.medical_aid_name ? (
              <div className="grid gap-2 sm:grid-cols-3">
                <div>
                  <span className="text-sm text-muted-foreground">Provider</span>
                  <p className="font-medium">{patient.medical_aid_name}</p>
                </div>
                {patient.medical_aid_number && (
                  <div>
                    <span className="text-sm text-muted-foreground">Member Number</span>
                    <p className="font-medium">{patient.medical_aid_number}</p>
                  </div>
                )}
                {patient.medical_aid_plan && (
                  <div>
                    <span className="text-sm text-muted-foreground">Plan</span>
                    <p className="font-medium">{patient.medical_aid_plan}</p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-muted-foreground">Private / Cash patient</p>
            )}
          </div>

          <Separator />

          {/* Emergency Contact */}
          <div>
            <h3 className="font-medium text-sm text-muted-foreground mb-3 flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Emergency Contact
            </h3>
            {patient.emergency_contact_name ? (
              <div className="grid gap-2 sm:grid-cols-3">
                <div>
                  <span className="text-sm text-muted-foreground">Name</span>
                  <p className="font-medium">{patient.emergency_contact_name}</p>
                </div>
                {patient.emergency_contact_phone && (
                  <div>
                    <span className="text-sm text-muted-foreground">Phone</span>
                    <p className="font-medium">{patient.emergency_contact_phone}</p>
                  </div>
                )}
                {patient.emergency_contact_relationship && (
                  <div>
                    <span className="text-sm text-muted-foreground">Relationship</span>
                    <p className="font-medium">{patient.emergency_contact_relationship}</p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-muted-foreground">No emergency contact on file</p>
            )}
          </div>

          {/* Account Holder */}
          {patient.account_holder_name && (
            <>
              <Separator />
              <div>
                <h3 className="font-medium text-sm text-muted-foreground mb-3">Account Holder</h3>
                <div className="grid gap-2 sm:grid-cols-3">
                  <div>
                    <span className="text-sm text-muted-foreground">Name</span>
                    <p className="font-medium">{patient.account_holder_name}</p>
                  </div>
                  {patient.account_holder_id && (
                    <div>
                      <span className="text-sm text-muted-foreground">ID Number</span>
                      <p className="font-medium">{patient.account_holder_id}</p>
                    </div>
                  )}
                  {patient.account_holder_phone && (
                    <div>
                      <span className="text-sm text-muted-foreground">Phone</span>
                      <p className="font-medium">{patient.account_holder_phone}</p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* Notes */}
          {patient.notes && (
            <>
              <Separator />
              <div>
                <h3 className="font-medium text-sm text-muted-foreground mb-2">Notes</h3>
                <p className="text-sm">{patient.notes}</p>
              </div>
            </>
          )}

          {/* Registration Info */}
          <div className="pt-4 border-t text-xs text-muted-foreground">
            Registered: {patient.created_at && format(new Date(patient.created_at), "dd MMM yyyy 'at' HH:mm")}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
