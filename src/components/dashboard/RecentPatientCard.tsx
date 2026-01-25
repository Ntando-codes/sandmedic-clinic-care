import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Phone, 
  Mail, 
  Calendar, 
  MapPin, 
  Shield, 
  AlertTriangle,
  Heart,
  UserCheck
} from "lucide-react";
import type { RecentPatient } from "@/hooks/useDashboardStats";

interface RecentPatientCardProps {
  patient: RecentPatient;
}

export function RecentPatientCard({ patient }: RecentPatientCardProps) {
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "Not provided";
    try {
      return format(new Date(dateStr), "dd MMM yyyy");
    } catch {
      return dateStr;
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3 bg-muted/30">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-base">
                {patient.first_name} {patient.last_name}
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Registered {formatDate(patient.created_at)}
              </p>
            </div>
          </div>
          {patient.gender && (
            <Badge variant="outline" className="capitalize">
              {patient.gender}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-4 space-y-4">
        {/* Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex items-center gap-2 text-sm">
            <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="truncate">{patient.phone}</span>
          </div>
          {patient.email && (
            <div className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="truncate">{patient.email}</span>
            </div>
          )}
          {patient.date_of_birth && (
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
              <span>DOB: {formatDate(patient.date_of_birth)}</span>
            </div>
          )}
          {patient.id_number && (
            <div className="flex items-center gap-2 text-sm">
              <UserCheck className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="truncate">ID: {patient.id_number}</span>
            </div>
          )}
        </div>

        {/* Address */}
        {patient.address && (
          <div className="flex items-start gap-2 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
            <span className="text-muted-foreground">{patient.address}</span>
          </div>
        )}

        {/* Medical Aid */}
        {patient.medical_aid_name && (
          <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
            <div className="flex items-center gap-2 text-sm font-medium text-blue-700 dark:text-blue-300 mb-1">
              <Shield className="h-4 w-4" />
              Medical Aid
            </div>
            <div className="text-sm space-y-1">
              <p><span className="text-muted-foreground">Provider:</span> {patient.medical_aid_name}</p>
              {patient.medical_aid_number && (
                <p><span className="text-muted-foreground">Number:</span> {patient.medical_aid_number}</p>
              )}
              {patient.medical_aid_plan && (
                <p><span className="text-muted-foreground">Plan:</span> {patient.medical_aid_plan}</p>
              )}
            </div>
          </div>
        )}

        {/* Emergency Contact */}
        {patient.emergency_contact_name && (
          <div className="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-lg">
            <div className="flex items-center gap-2 text-sm font-medium text-amber-700 dark:text-amber-300 mb-1">
              <Phone className="h-4 w-4" />
              Emergency Contact
            </div>
            <div className="text-sm">
              <p>{patient.emergency_contact_name}</p>
              {patient.emergency_contact_relationship && (
                <p className="text-muted-foreground text-xs capitalize">
                  ({patient.emergency_contact_relationship})
                </p>
              )}
              {patient.emergency_contact_phone && (
                <p className="mt-1">{patient.emergency_contact_phone}</p>
              )}
            </div>
          </div>
        )}

        {/* Allergies */}
        {patient.allergies && patient.allergies.length > 0 && (
          <div className="p-3 bg-red-50 dark:bg-red-950/30 rounded-lg">
            <div className="flex items-center gap-2 text-sm font-medium text-red-700 dark:text-red-300 mb-2">
              <AlertTriangle className="h-4 w-4" />
              Allergies
            </div>
            <div className="flex flex-wrap gap-1">
              {patient.allergies.map((allergy, i) => (
                <Badge key={i} variant="destructive" className="text-xs">
                  {allergy}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Chronic Conditions */}
        {patient.chronic_conditions && patient.chronic_conditions.length > 0 && (
          <div className="p-3 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
            <div className="flex items-center gap-2 text-sm font-medium text-purple-700 dark:text-purple-300 mb-2">
              <Heart className="h-4 w-4" />
              Chronic Conditions
            </div>
            <div className="flex flex-wrap gap-1">
              {patient.chronic_conditions.map((condition, i) => (
                <Badge key={i} variant="secondary" className="text-xs bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300">
                  {condition}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}