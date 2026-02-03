import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import { Printer } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface FormField {
  value: string;
  touched: boolean;
  required: boolean;
}

interface MedicalFormData {
  // Patient Details
  surname: FormField;
  firstNames: FormField;
  title: FormField;
  dateOfBirth: FormField;
  idNumber: FormField;
  occupation: FormField;
  homeLanguage: FormField;
  maritalStatus: FormField;
  telHome: FormField;
  telBusiness: FormField;
  cell: FormField;
  email: FormField;
  
  // Responsible Person
  respSurname: FormField;
  respFirstNames: FormField;
  respTitle: FormField;
  respIdNumber: FormField;
  respHomeAddress: FormField;
  respHomeCode: FormField;
  respPostalAddress: FormField;
  respPostalCode: FormField;
  respEmployer: FormField;
  respWorkAddress: FormField;
  respWorkCode: FormField;
  respTelHome: FormField;
  respTelBusiness: FormField;
  respCell: FormField;
  respEmail: FormField;
  
  // Medical Aid
  medicalAidName: FormField;
  medicalAidNumber: FormField;
  memberName: FormField;
  memberIdNumber: FormField;
  medicalTelHome: FormField;
  medicalTelBusiness: FormField;
  medicalCell: FormField;
  
  // Nearest Family/Friend
  nearestName: FormField;
  nearestRelationship: FormField;
  nearestAddress: FormField;
  nearestCode: FormField;
  nearestTelHome: FormField;
  nearestTelBusiness: FormField;
  nearestCell: FormField;
  
  // Referred By
  referredByName: FormField;
  referredByTel: FormField;
}

interface FamilyMember {
  name: string;
  dateOfBirth: string;
  allergies: string;
  other: string;
}

const createField = (required: boolean = false): FormField => ({
  value: "",
  touched: false,
  required,
});

const initialFormData: MedicalFormData = {
  // Patient Details - Required fields
  surname: createField(true),
  firstNames: createField(true),
  title: createField(true),
  dateOfBirth: createField(true),
  idNumber: createField(true),
  occupation: createField(),
  homeLanguage: createField(),
  maritalStatus: createField(),
  telHome: createField(),
  telBusiness: createField(),
  cell: createField(true),
  email: createField(),
  
  // Responsible Person
  respSurname: createField(),
  respFirstNames: createField(),
  respTitle: createField(),
  respIdNumber: createField(),
  respHomeAddress: createField(),
  respHomeCode: createField(),
  respPostalAddress: createField(),
  respPostalCode: createField(),
  respEmployer: createField(),
  respWorkAddress: createField(),
  respWorkCode: createField(),
  respTelHome: createField(),
  respTelBusiness: createField(),
  respCell: createField(),
  respEmail: createField(),
  
  // Medical Aid
  medicalAidName: createField(),
  medicalAidNumber: createField(),
  memberName: createField(),
  memberIdNumber: createField(),
  medicalTelHome: createField(),
  medicalTelBusiness: createField(),
  medicalCell: createField(),
  
  // Nearest Family/Friend
  nearestName: createField(true),
  nearestRelationship: createField(true),
  nearestAddress: createField(),
  nearestCode: createField(),
  nearestTelHome: createField(),
  nearestTelBusiness: createField(),
  nearestCell: createField(true),
  
  // Referred By
  referredByName: createField(),
  referredByTel: createField(),
};

export function MedicalFileForm() {
  const [formData, setFormData] = useState<MedicalFormData>(initialFormData);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([
    { name: "", dateOfBirth: "", allergies: "", other: "" }
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: keyof MedicalFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: { ...prev[field], value, touched: true }
    }));
  };

  const isFieldInvalid = (field: FormField): boolean => {
    return field.required && field.touched && !field.value.trim();
  };

  const getInputClassName = (field: FormField): string => {
    return cn(
      "h-11 bg-white",
      isFieldInvalid(field) && "border-destructive ring-1 ring-destructive bg-destructive/5"
    );
  };

  const addFamilyMember = () => {
    setFamilyMembers(prev => [...prev, { name: "", dateOfBirth: "", allergies: "", other: "" }]);
  };

  const updateFamilyMember = (index: number, field: keyof FamilyMember, value: string) => {
    setFamilyMembers(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    const touchedData = { ...formData };
    (Object.keys(touchedData) as Array<keyof MedicalFormData>).forEach(key => {
      touchedData[key] = { ...touchedData[key], touched: true };
    });
    setFormData(touchedData);
    
    // Check required fields
    const requiredFields = (Object.entries(touchedData) as Array<[keyof MedicalFormData, FormField]>)
      .filter(([_, field]) => field.required && !field.value.trim());
    
    if (requiredFields.length > 0) {
      toast({
        title: "Please fill in all required fields",
        description: "Required fields are highlighted in red.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Prepare patient data for the secure edge function
      const patientData = {
        first_name: formData.firstNames.value.trim(),
        last_name: formData.surname.value.trim(),
        id_number: formData.idNumber.value.trim() || null,
        date_of_birth: formData.dateOfBirth.value || null,
        gender: formData.title.value === "Mr" ? "Male" : formData.title.value === "Mrs" || formData.title.value === "Miss" || formData.title.value === "Ms" ? "Female" : null,
        phone: formData.cell.value.trim(),
        email: formData.email.value.trim() || null,
        address: formData.respHomeAddress.value.trim() || null,
        medical_aid_name: formData.medicalAidName.value.trim() || null,
        medical_aid_number: formData.medicalAidNumber.value.trim() || null,
        medical_aid_plan: null,
        emergency_contact_name: formData.nearestName.value.trim() || null,
        emergency_contact_phone: formData.nearestCell.value.trim() || null,
        emergency_contact_relationship: formData.nearestRelationship.value.trim() || null,
        account_holder_name: formData.respFirstNames.value.trim() && formData.respSurname.value.trim() 
          ? `${formData.respFirstNames.value.trim()} ${formData.respSurname.value.trim()}` 
          : null,
        account_holder_id: formData.respIdNumber.value.trim() || null,
        account_holder_phone: formData.respCell.value.trim() || null,
        notes: formData.referredByName.value.trim() 
          ? `Referred by: ${formData.referredByName.value.trim()} (${formData.referredByTel.value.trim() || "No phone"})` 
          : null,
        // Additional fields for the extended patient schema
        title: formData.title.value || null,
        occupation: formData.occupation.value.trim() || null,
        home_language: formData.homeLanguage.value || null,
        marital_status: formData.maritalStatus.value || null,
        tel_home: formData.telHome.value.trim() || null,
        tel_business: formData.telBusiness.value.trim() || null,
        account_holder_title: formData.respTitle.value || null,
        account_holder_home_address: formData.respHomeAddress.value.trim() || null,
        account_holder_home_code: formData.respHomeCode.value.trim() || null,
        account_holder_postal_address: formData.respPostalAddress.value.trim() || null,
        account_holder_postal_code: formData.respPostalCode.value.trim() || null,
        account_holder_employer: formData.respEmployer.value.trim() || null,
        account_holder_work_address: formData.respWorkAddress.value.trim() || null,
        account_holder_work_code: formData.respWorkCode.value.trim() || null,
        account_holder_tel_home: formData.respTelHome.value.trim() || null,
        account_holder_tel_business: formData.respTelBusiness.value.trim() || null,
        account_holder_email: formData.respEmail.value.trim() || null,
        medical_aid_member_name: formData.memberName.value.trim() || null,
        medical_aid_member_id: formData.memberIdNumber.value.trim() || null,
        medical_aid_tel_home: formData.medicalTelHome.value.trim() || null,
        medical_aid_tel_business: formData.medicalTelBusiness.value.trim() || null,
        medical_aid_cell: formData.medicalCell.value.trim() || null,
        emergency_contact_address: formData.nearestAddress.value.trim() || null,
        emergency_contact_code: formData.nearestCode.value.trim() || null,
        emergency_contact_tel_home: formData.nearestTelHome.value.trim() || null,
        emergency_contact_tel_business: formData.nearestTelBusiness.value.trim() || null,
        referred_by_name: formData.referredByName.value.trim() || null,
        referred_by_tel: formData.referredByTel.value.trim() || null,
        family_members: familyMembers.filter(m => m.name.trim()).length > 0 
          ? familyMembers.filter(m => m.name.trim()) 
          : null,
      };

      // Use the secure edge function instead of direct database access
      // This ensures rate limiting and server-side validation are applied
      const { data, error } = await supabase.functions.invoke("register-patient", {
        body: {
          patient: patientData,
          // No appointment or PDF for this form - just patient registration
        },
      });

      if (error) {
        console.error("Error saving patient:", error);
        toast({
          title: "Submission Failed",
          description: "There was an error saving your information. Please try again.",
          variant: "destructive",
        });
        return;
      }

      if (data?.error) {
        console.error("Edge function error:", data.error);
        // Map specific error codes to user-friendly messages
        let userMessage = "There was an error saving your information. Please try again.";
        if (data.error.includes("rate limit")) {
          userMessage = "Too many requests. Please wait a few minutes and try again.";
        } else if (data.error.includes("phone")) {
          userMessage = "Please provide a valid phone number.";
        }
        toast({
          title: "Submission Failed",
          description: userMessage,
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Medical File Submitted Successfully",
        description: "Your medical file has been received. We will contact you to confirm your appointment.",
      });

      // Reset form after successful submission
      setFormData(initialFormData);
      setFamilyMembers([{ name: "", dateOfBirth: "", allergies: "", other: "" }]);
      
    } catch (err) {
      console.error("Unexpected error:", err);
      toast({
        title: "Submission Failed",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      {/* Section 1: Patient Details */}
      <div className="bg-card rounded-lg border border-border p-6 space-y-6">
        <div className="border-b border-border pb-4">
          <h2 className="font-serif text-2xl text-foreground">
            1. Patient Details / Pasiënt Besonderhede
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Fields marked with * are required</p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="surname">Surname / Van *</Label>
            <Input
              id="surname"
              value={formData.surname.value}
              onChange={(e) => updateField("surname", e.target.value)}
              onBlur={() => updateField("surname", formData.surname.value)}
              className={getInputClassName(formData.surname)}
              placeholder="Enter surname"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="firstNames">First Names / Voorname *</Label>
            <Input
              id="firstNames"
              value={formData.firstNames.value}
              onChange={(e) => updateField("firstNames", e.target.value)}
              onBlur={() => updateField("firstNames", formData.firstNames.value)}
              className={getInputClassName(formData.firstNames)}
              placeholder="Enter first names"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="title">Mr/Mrs/Miss / Mnr/Mev/Mej *</Label>
            <Select 
              value={formData.title.value} 
              onValueChange={(value) => updateField("title", value)}
            >
              <SelectTrigger 
                id="title" 
                className={getInputClassName(formData.title)}
              >
                <SelectValue placeholder="Select title" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Mr">Mr / Mnr</SelectItem>
                <SelectItem value="Mrs">Mrs / Mev</SelectItem>
                <SelectItem value="Miss">Miss / Mej</SelectItem>
                <SelectItem value="Ms">Ms</SelectItem>
                <SelectItem value="Dr">Dr</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="dateOfBirth">Date of Birth / Geboortedatum *</Label>
            <Input
              id="dateOfBirth"
              type="date"
              value={formData.dateOfBirth.value}
              onChange={(e) => updateField("dateOfBirth", e.target.value)}
              onBlur={() => updateField("dateOfBirth", formData.dateOfBirth.value)}
              className={getInputClassName(formData.dateOfBirth)}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="idNumber">I.D. Number / I.D. Nommer *</Label>
            <Input
              id="idNumber"
              value={formData.idNumber.value}
              onChange={(e) => updateField("idNumber", e.target.value)}
              onBlur={() => updateField("idNumber", formData.idNumber.value)}
              className={getInputClassName(formData.idNumber)}
              placeholder="13 digit ID number"
              maxLength={13}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="occupation">Occupation / Beroep</Label>
            <Input
              id="occupation"
              value={formData.occupation.value}
              onChange={(e) => updateField("occupation", e.target.value)}
              className={getInputClassName(formData.occupation)}
              placeholder="Your occupation"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="homeLanguage">Home Language / Huistaal</Label>
            <Select 
              value={formData.homeLanguage.value} 
              onValueChange={(value) => updateField("homeLanguage", value)}
            >
              <SelectTrigger id="homeLanguage" className="h-11 bg-white">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Afrikaans">Afrikaans</SelectItem>
                <SelectItem value="Zulu">Zulu</SelectItem>
                <SelectItem value="Xhosa">Xhosa</SelectItem>
                <SelectItem value="Sotho">Sotho</SelectItem>
                <SelectItem value="Tswana">Tswana</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="maritalStatus">Marital Status / Huwelikstatus</Label>
            <Select 
              value={formData.maritalStatus.value} 
              onValueChange={(value) => updateField("maritalStatus", value)}
            >
              <SelectTrigger id="maritalStatus" className="h-11 bg-white">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Single">Single</SelectItem>
                <SelectItem value="Married">Married</SelectItem>
                <SelectItem value="Divorced">Divorced</SelectItem>
                <SelectItem value="Widowed">Widowed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="border-t border-border pt-4">
          <h3 className="font-medium text-foreground mb-4">Contact Details / Kontakbesonderhede</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="telHome">Tel. (H)</Label>
              <Input
                id="telHome"
                type="tel"
                value={formData.telHome.value}
                onChange={(e) => updateField("telHome", e.target.value)}
                className={getInputClassName(formData.telHome)}
                placeholder="Home phone"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="telBusiness">Tel. (B)</Label>
              <Input
                id="telBusiness"
                type="tel"
                value={formData.telBusiness.value}
                onChange={(e) => updateField("telBusiness", e.target.value)}
                className={getInputClassName(formData.telBusiness)}
                placeholder="Business phone"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="cell">Cell / Sel *</Label>
              <Input
                id="cell"
                type="tel"
                value={formData.cell.value}
                onChange={(e) => updateField("cell", e.target.value)}
                onBlur={() => updateField("cell", formData.cell.value)}
                className={getInputClassName(formData.cell)}
                placeholder="Cell phone"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">E-mail / E-pos</Label>
              <Input
                id="email"
                type="email"
                value={formData.email.value}
                onChange={(e) => updateField("email", e.target.value)}
                className={getInputClassName(formData.email)}
                placeholder="Email address"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Person Responsible for Account */}
      <div className="bg-card rounded-lg border border-border p-6 space-y-6">
        <div className="border-b border-border pb-4">
          <h2 className="font-serif text-2xl text-foreground">
            2. Person Responsible for Account / Persoon Verantwoordelik vir Rekening
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Complete if different from patient</p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="respSurname">Surname / Van</Label>
            <Input
              id="respSurname"
              value={formData.respSurname.value}
              onChange={(e) => updateField("respSurname", e.target.value)}
              className={getInputClassName(formData.respSurname)}
              placeholder="Enter surname"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="respFirstNames">First Names / Voorname</Label>
            <Input
              id="respFirstNames"
              value={formData.respFirstNames.value}
              onChange={(e) => updateField("respFirstNames", e.target.value)}
              className={getInputClassName(formData.respFirstNames)}
              placeholder="Enter first names"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="respTitle">Mr/Mrs/Miss / Mnr/Mev/Mej</Label>
            <Select 
              value={formData.respTitle.value} 
              onValueChange={(value) => updateField("respTitle", value)}
            >
              <SelectTrigger id="respTitle" className="h-11 bg-white">
                <SelectValue placeholder="Select title" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Mr">Mr / Mnr</SelectItem>
                <SelectItem value="Mrs">Mrs / Mev</SelectItem>
                <SelectItem value="Miss">Miss / Mej</SelectItem>
                <SelectItem value="Ms">Ms</SelectItem>
                <SelectItem value="Dr">Dr</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="respIdNumber">I.D. Number / I.D. Nommer</Label>
            <Input
              id="respIdNumber"
              value={formData.respIdNumber.value}
              onChange={(e) => updateField("respIdNumber", e.target.value)}
              className={getInputClassName(formData.respIdNumber)}
              placeholder="13 digit ID number"
              maxLength={13}
            />
          </div>
        </div>
        
        <div className="border-t border-border pt-4">
          <h3 className="font-medium text-foreground mb-4">Addresses / Adresse</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="respHomeAddress">Home Address / Woonadres</Label>
              <Input
                id="respHomeAddress"
                value={formData.respHomeAddress.value}
                onChange={(e) => updateField("respHomeAddress", e.target.value)}
                className={getInputClassName(formData.respHomeAddress)}
                placeholder="Home address"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="respHomeCode">Code / Kode</Label>
              <Input
                id="respHomeCode"
                value={formData.respHomeCode.value}
                onChange={(e) => updateField("respHomeCode", e.target.value)}
                className={getInputClassName(formData.respHomeCode)}
                placeholder="Postal code"
                maxLength={4}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="respPostalAddress">Postal Address / Posadres</Label>
              <Input
                id="respPostalAddress"
                value={formData.respPostalAddress.value}
                onChange={(e) => updateField("respPostalAddress", e.target.value)}
                className={getInputClassName(formData.respPostalAddress)}
                placeholder="Postal address"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="respPostalCode">Code / Kode</Label>
              <Input
                id="respPostalCode"
                value={formData.respPostalCode.value}
                onChange={(e) => updateField("respPostalCode", e.target.value)}
                className={getInputClassName(formData.respPostalCode)}
                placeholder="Postal code"
                maxLength={4}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="respEmployer">Employer / Werkgewer</Label>
              <Input
                id="respEmployer"
                value={formData.respEmployer.value}
                onChange={(e) => updateField("respEmployer", e.target.value)}
                className={getInputClassName(formData.respEmployer)}
                placeholder="Employer name"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="respWorkAddress">Work Address / Werkadres</Label>
              <Input
                id="respWorkAddress"
                value={formData.respWorkAddress.value}
                onChange={(e) => updateField("respWorkAddress", e.target.value)}
                className={getInputClassName(formData.respWorkAddress)}
                placeholder="Work address"
              />
            </div>
          </div>
        </div>
        
        <div className="border-t border-border pt-4">
          <h3 className="font-medium text-foreground mb-4">Contact Details / Kontakbesonderhede</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="respTelHome">Tel. (H)</Label>
              <Input
                id="respTelHome"
                type="tel"
                value={formData.respTelHome.value}
                onChange={(e) => updateField("respTelHome", e.target.value)}
                className={getInputClassName(formData.respTelHome)}
                placeholder="Home phone"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="respTelBusiness">Tel. (B)</Label>
              <Input
                id="respTelBusiness"
                type="tel"
                value={formData.respTelBusiness.value}
                onChange={(e) => updateField("respTelBusiness", e.target.value)}
                className={getInputClassName(formData.respTelBusiness)}
                placeholder="Business phone"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="respCell">Cell / Sel</Label>
              <Input
                id="respCell"
                type="tel"
                value={formData.respCell.value}
                onChange={(e) => updateField("respCell", e.target.value)}
                className={getInputClassName(formData.respCell)}
                placeholder="Cell phone"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="respEmail">E-mail / E-pos</Label>
              <Input
                id="respEmail"
                type="email"
                value={formData.respEmail.value}
                onChange={(e) => updateField("respEmail", e.target.value)}
                className={getInputClassName(formData.respEmail)}
                placeholder="Email address"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Medical Aid */}
      <div className="bg-card rounded-lg border border-border p-6 space-y-6">
        <div className="border-b border-border pb-4">
          <h2 className="font-serif text-2xl text-foreground">
            3. Medical Aid / Mediese Fonds
          </h2>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="medicalAidName">Name / Naam</Label>
            <Input
              id="medicalAidName"
              value={formData.medicalAidName.value}
              onChange={(e) => updateField("medicalAidName", e.target.value)}
              className={getInputClassName(formData.medicalAidName)}
              placeholder="Medical aid name"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="medicalAidNumber">Number / Nommer</Label>
            <Input
              id="medicalAidNumber"
              value={formData.medicalAidNumber.value}
              onChange={(e) => updateField("medicalAidNumber", e.target.value)}
              className={getInputClassName(formData.medicalAidNumber)}
              placeholder="Medical aid number"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="memberName">Member's Name / Hooflid se Naam</Label>
            <Input
              id="memberName"
              value={formData.memberName.value}
              onChange={(e) => updateField("memberName", e.target.value)}
              className={getInputClassName(formData.memberName)}
              placeholder="Main member name"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="memberIdNumber">I.D. No / I.D. Nr</Label>
            <Input
              id="memberIdNumber"
              value={formData.memberIdNumber.value}
              onChange={(e) => updateField("memberIdNumber", e.target.value)}
              className={getInputClassName(formData.memberIdNumber)}
              placeholder="Member ID number"
              maxLength={13}
            />
          </div>
        </div>
        
        <div className="border-t border-border pt-4">
          <h3 className="font-medium text-foreground mb-4">Contact Details / Kontakbesonderhede</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="medicalTelHome">Tel. (H)</Label>
              <Input
                id="medicalTelHome"
                type="tel"
                value={formData.medicalTelHome.value}
                onChange={(e) => updateField("medicalTelHome", e.target.value)}
                className={getInputClassName(formData.medicalTelHome)}
                placeholder="Home phone"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="medicalTelBusiness">Tel. (B)</Label>
              <Input
                id="medicalTelBusiness"
                type="tel"
                value={formData.medicalTelBusiness.value}
                onChange={(e) => updateField("medicalTelBusiness", e.target.value)}
                className={getInputClassName(formData.medicalTelBusiness)}
                placeholder="Business phone"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="medicalCell">Cell / Sel</Label>
              <Input
                id="medicalCell"
                type="tel"
                value={formData.medicalCell.value}
                onChange={(e) => updateField("medicalCell", e.target.value)}
                className={getInputClassName(formData.medicalCell)}
                placeholder="Cell phone"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 4: Nearest Family/Friend */}
      <div className="bg-card rounded-lg border border-border p-6 space-y-6">
        <div className="border-b border-border pb-4">
          <h2 className="font-serif text-2xl text-foreground">
            4. Nearest Family / Friend / Naaste Familie / Vriend
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Emergency contact required</p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="nearestName">Name / Naam *</Label>
            <Input
              id="nearestName"
              value={formData.nearestName.value}
              onChange={(e) => updateField("nearestName", e.target.value)}
              onBlur={() => updateField("nearestName", formData.nearestName.value)}
              className={getInputClassName(formData.nearestName)}
              placeholder="Contact name"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="nearestRelationship">Relationship / Verwantskap *</Label>
            <Input
              id="nearestRelationship"
              value={formData.nearestRelationship.value}
              onChange={(e) => updateField("nearestRelationship", e.target.value)}
              onBlur={() => updateField("nearestRelationship", formData.nearestRelationship.value)}
              className={getInputClassName(formData.nearestRelationship)}
              placeholder="e.g. Spouse, Parent, Friend"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="nearestAddress">Address / Adres</Label>
            <Input
              id="nearestAddress"
              value={formData.nearestAddress.value}
              onChange={(e) => updateField("nearestAddress", e.target.value)}
              className={getInputClassName(formData.nearestAddress)}
              placeholder="Address"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="nearestCode">Code / Kode</Label>
            <Input
              id="nearestCode"
              value={formData.nearestCode.value}
              onChange={(e) => updateField("nearestCode", e.target.value)}
              className={getInputClassName(formData.nearestCode)}
              placeholder="Postal code"
              maxLength={4}
            />
          </div>
        </div>
        
        <div className="border-t border-border pt-4">
          <h3 className="font-medium text-foreground mb-4">Contact Details / Kontakbesonderhede</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nearestTelHome">Tel. (H)</Label>
              <Input
                id="nearestTelHome"
                type="tel"
                value={formData.nearestTelHome.value}
                onChange={(e) => updateField("nearestTelHome", e.target.value)}
                className={getInputClassName(formData.nearestTelHome)}
                placeholder="Home phone"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="nearestTelBusiness">Tel. (B)</Label>
              <Input
                id="nearestTelBusiness"
                type="tel"
                value={formData.nearestTelBusiness.value}
                onChange={(e) => updateField("nearestTelBusiness", e.target.value)}
                className={getInputClassName(formData.nearestTelBusiness)}
                placeholder="Business phone"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="nearestCell">Cell / Sel *</Label>
              <Input
                id="nearestCell"
                type="tel"
                value={formData.nearestCell.value}
                onChange={(e) => updateField("nearestCell", e.target.value)}
                onBlur={() => updateField("nearestCell", formData.nearestCell.value)}
                className={getInputClassName(formData.nearestCell)}
                placeholder="Cell phone"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 5: Referred By */}
      <div className="bg-card rounded-lg border border-border p-6 space-y-6">
        <div className="border-b border-border pb-4">
          <h2 className="font-serif text-2xl text-foreground">
            5. Referred By / Verwys Deur
          </h2>
        </div>
        
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="referredByName">Name / Naam</Label>
            <Input
              id="referredByName"
              value={formData.referredByName.value}
              onChange={(e) => updateField("referredByName", e.target.value)}
              className={getInputClassName(formData.referredByName)}
              placeholder="Who referred you?"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="referredByTel">Tel</Label>
            <Input
              id="referredByTel"
              type="tel"
              value={formData.referredByTel.value}
              onChange={(e) => updateField("referredByTel", e.target.value)}
              className={getInputClassName(formData.referredByTel)}
              placeholder="Their phone number"
            />
          </div>
        </div>
      </div>

      {/* Section 6: Family Details */}
      <div className="bg-card rounded-lg border border-border p-6 space-y-6">
        <div className="border-b border-border pb-4">
          <h2 className="font-serif text-2xl text-foreground">
            6. Family Details / Familie Besonderhede
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Add dependents if applicable</p>
        </div>
        
        {familyMembers.map((member, index) => (
          <div key={index} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-4 border-b border-border last:border-0">
            <div className="space-y-2">
              <Label htmlFor={`family-name-${index}`}>Names / Name</Label>
              <Input
                id={`family-name-${index}`}
                value={member.name}
                onChange={(e) => updateFamilyMember(index, "name", e.target.value)}
                className="h-11 bg-white"
                placeholder="Full name"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor={`family-dob-${index}`}>Date of Birth / Geboortedatum</Label>
              <Input
                id={`family-dob-${index}`}
                type="date"
                value={member.dateOfBirth}
                onChange={(e) => updateFamilyMember(index, "dateOfBirth", e.target.value)}
                className="h-11 bg-white"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor={`family-allergies-${index}`}>Allergies / Allergie</Label>
              <Input
                id={`family-allergies-${index}`}
                value={member.allergies}
                onChange={(e) => updateFamilyMember(index, "allergies", e.target.value)}
                className="h-11 bg-white"
                placeholder="List any allergies"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor={`family-other-${index}`}>Other / Ander</Label>
              <Input
                id={`family-other-${index}`}
                value={member.other}
                onChange={(e) => updateFamilyMember(index, "other", e.target.value)}
                className="h-11 bg-white"
                placeholder="Other info"
              />
            </div>
          </div>
        ))}
        
        <Button 
          type="button" 
          variant="outline" 
          onClick={addFamilyMember}
          className="w-full sm:w-auto"
        >
          + Add Family Member / Voeg Familielid By
        </Button>
      </div>

      {/* Submit & Print Buttons */}
      <div className="text-center space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            type="submit" 
            size="lg" 
            disabled={isSubmitting}
            className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-12 h-14 uppercase tracking-wider"
          >
            {isSubmitting ? "Submitting..." : "Submit Medical File"}
          </Button>
          <Button 
            type="button" 
            size="lg" 
            variant="outline"
            onClick={() => window.print()}
            className="text-lg px-8 h-14 gap-2"
          >
            <Printer className="h-5 w-5" />
            Print / Download PDF
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Your information is kept confidential and secure. Use Print to save as PDF.
        </p>
      </div>
    </form>
  );
}
