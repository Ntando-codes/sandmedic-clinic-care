import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { Plus, Trash2 } from "lucide-react";

interface FormField {
  value: string;
  touched: boolean;
  required: boolean;
}

export interface MedicalFormData {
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

  // Consent
  consent: boolean;
}

export interface FamilyMember {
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

export const initialMedicalFormData: MedicalFormData = {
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

  consent: false,
};

interface BookingMedicalFormProps {
  formData: MedicalFormData;
  setFormData: React.Dispatch<React.SetStateAction<MedicalFormData>>;
  familyMembers: FamilyMember[];
  setFamilyMembers: React.Dispatch<React.SetStateAction<FamilyMember[]>>;
}

export function BookingMedicalForm({
  formData,
  setFormData,
  familyMembers,
  setFamilyMembers,
}: BookingMedicalFormProps) {
  const updateField = (field: keyof MedicalFormData, value: string | boolean) => {
    if (field === 'consent') {
      setFormData(prev => ({ ...prev, consent: value as boolean }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: { ...(prev[field] as FormField), value: value as string, touched: true }
      }));
    }
  };

  const isFieldInvalid = (field: FormField): boolean => {
    return field.required && field.touched && !field.value.trim();
  };

  const getInputClassName = (field: FormField): string => {
    return cn(
      "h-10 bg-background",
      isFieldInvalid(field) && "border-destructive ring-1 ring-destructive bg-destructive/5"
    );
  };

  const addFamilyMember = () => {
    setFamilyMembers(prev => [...prev, { name: "", dateOfBirth: "", allergies: "", other: "" }]);
  };

  const removeFamilyMember = (index: number) => {
    if (familyMembers.length > 1) {
      setFamilyMembers(prev => prev.filter((_, i) => i !== index));
    }
  };

  const updateFamilyMember = (index: number, field: keyof FamilyMember, value: string) => {
    setFamilyMembers(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  return (
    <div className="space-y-6">
      {/* Section 1: Patient Details */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold">
            1. Patient Details / Pasiënt Besonderhede
          </CardTitle>
          <p className="text-sm text-muted-foreground">Fields marked with * are required</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="surname">Surname / Van *</Label>
              <Input
                id="surname"
                value={formData.surname.value}
                onChange={(e) => updateField("surname", e.target.value)}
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
                <SelectTrigger className={getInputClassName(formData.title)}>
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
                className={getInputClassName(formData.dateOfBirth)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="idNumber">I.D. Number / I.D. Nommer *</Label>
              <Input
                id="idNumber"
                value={formData.idNumber.value}
                onChange={(e) => updateField("idNumber", e.target.value)}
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
                placeholder="Your occupation"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="homeLanguage">Home Language / Huistaal</Label>
              <Select 
                value={formData.homeLanguage.value} 
                onValueChange={(value) => updateField("homeLanguage", value)}
              >
                <SelectTrigger>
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
                <SelectTrigger>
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
          
          <div className="border-t pt-4">
            <h4 className="font-medium text-sm text-muted-foreground mb-3">Contact Details / Kontakbesonderhede</h4>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="telHome">Tel. (H)</Label>
                <Input
                  id="telHome"
                  type="tel"
                  value={formData.telHome.value}
                  onChange={(e) => updateField("telHome", e.target.value)}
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
                  placeholder="Email address"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section 2: Person Responsible for Account */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold">
            2. Person Responsible for Account / Persoon Verantwoordelik vir Rekening
          </CardTitle>
          <p className="text-sm text-muted-foreground">Complete if different from patient</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="respSurname">Surname / Van</Label>
              <Input
                id="respSurname"
                value={formData.respSurname.value}
                onChange={(e) => updateField("respSurname", e.target.value)}
                placeholder="Enter surname"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="respFirstNames">First Names / Voorname</Label>
              <Input
                id="respFirstNames"
                value={formData.respFirstNames.value}
                onChange={(e) => updateField("respFirstNames", e.target.value)}
                placeholder="Enter first names"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="respTitle">Mr/Mrs/Miss / Mnr/Mev/Mej</Label>
              <Select 
                value={formData.respTitle.value} 
                onValueChange={(value) => updateField("respTitle", value)}
              >
                <SelectTrigger>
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
                placeholder="13 digit ID number"
                maxLength={13}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="respHomeAddress">Home Address / Woonadres</Label>
              <Input
                id="respHomeAddress"
                value={formData.respHomeAddress.value}
                onChange={(e) => updateField("respHomeAddress", e.target.value)}
                placeholder="Home address"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="respHomeCode">Code / Kode</Label>
              <Input
                id="respHomeCode"
                value={formData.respHomeCode.value}
                onChange={(e) => updateField("respHomeCode", e.target.value)}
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
                placeholder="Postal address"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="respPostalCode">Code / Kode</Label>
              <Input
                id="respPostalCode"
                value={formData.respPostalCode.value}
                onChange={(e) => updateField("respPostalCode", e.target.value)}
                placeholder="Postal code"
                maxLength={4}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="respEmployer">Employer / Werkgewer</Label>
              <Input
                id="respEmployer"
                value={formData.respEmployer.value}
                onChange={(e) => updateField("respEmployer", e.target.value)}
                placeholder="Employer name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="respWorkAddress">Work Address / Werksadres</Label>
              <Input
                id="respWorkAddress"
                value={formData.respWorkAddress.value}
                onChange={(e) => updateField("respWorkAddress", e.target.value)}
                placeholder="Work address"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="respWorkCode">Code / Kode</Label>
              <Input
                id="respWorkCode"
                value={formData.respWorkCode.value}
                onChange={(e) => updateField("respWorkCode", e.target.value)}
                placeholder="Postal code"
                maxLength={4}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="respTelHome">Tel. (H)</Label>
              <Input
                id="respTelHome"
                type="tel"
                value={formData.respTelHome.value}
                onChange={(e) => updateField("respTelHome", e.target.value)}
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
                placeholder="Cell phone"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="respEmail">E-Mail / E-Pos</Label>
              <Input
                id="respEmail"
                type="email"
                value={formData.respEmail.value}
                onChange={(e) => updateField("respEmail", e.target.value)}
                placeholder="Email address"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section 3: Medical Aid */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold">
            3. Medical Aid / Mediese Fonds
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="medicalAidName">Name / Naam</Label>
              <Input
                id="medicalAidName"
                value={formData.medicalAidName.value}
                onChange={(e) => updateField("medicalAidName", e.target.value)}
                placeholder="Medical aid name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="medicalAidNumber">Number / Nommer</Label>
              <Input
                id="medicalAidNumber"
                value={formData.medicalAidNumber.value}
                onChange={(e) => updateField("medicalAidNumber", e.target.value)}
                placeholder="Member number"
              />
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="memberName">Member's Name / Hooflid se Naam</Label>
              <Input
                id="memberName"
                value={formData.memberName.value}
                onChange={(e) => updateField("memberName", e.target.value)}
                placeholder="Main member name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="memberIdNumber">I.D. No. / I.D. Nr.</Label>
              <Input
                id="memberIdNumber"
                value={formData.memberIdNumber.value}
                onChange={(e) => updateField("memberIdNumber", e.target.value)}
                placeholder="Member ID number"
                maxLength={13}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="medicalTelHome">Tel. (H)</Label>
              <Input
                id="medicalTelHome"
                type="tel"
                value={formData.medicalTelHome.value}
                onChange={(e) => updateField("medicalTelHome", e.target.value)}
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
                placeholder="Cell phone"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section 4: Nearest Family/Friend */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold">
            4. Nearest Family / Friend / Naaste Familie / Vriend
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nearestName">Name / Naam *</Label>
              <Input
                id="nearestName"
                value={formData.nearestName.value}
                onChange={(e) => updateField("nearestName", e.target.value)}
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
                className={getInputClassName(formData.nearestRelationship)}
                placeholder="e.g., Spouse, Parent"
              />
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nearestAddress">Address / Adres</Label>
              <Input
                id="nearestAddress"
                value={formData.nearestAddress.value}
                onChange={(e) => updateField("nearestAddress", e.target.value)}
                placeholder="Address"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nearestCode">Code / Kode</Label>
              <Input
                id="nearestCode"
                value={formData.nearestCode.value}
                onChange={(e) => updateField("nearestCode", e.target.value)}
                placeholder="Postal code"
                maxLength={4}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nearestTelHome">Tel. (H)</Label>
              <Input
                id="nearestTelHome"
                type="tel"
                value={formData.nearestTelHome.value}
                onChange={(e) => updateField("nearestTelHome", e.target.value)}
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
                className={getInputClassName(formData.nearestCell)}
                placeholder="Cell phone"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section 5: Referred By */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold">
            5. Referred By / Verwys Deur
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="referredByName">Name / Naam</Label>
              <Input
                id="referredByName"
                value={formData.referredByName.value}
                onChange={(e) => updateField("referredByName", e.target.value)}
                placeholder="Referrer name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="referredByTel">Tel</Label>
              <Input
                id="referredByTel"
                type="tel"
                value={formData.referredByTel.value}
                onChange={(e) => updateField("referredByTel", e.target.value)}
                placeholder="Phone number"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section 6: Family Details */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold">
            6. Family Details / Familie Besonderhede
          </CardTitle>
          <p className="text-sm text-muted-foreground">Add family members if applicable</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {familyMembers.map((member, index) => (
            <div key={index} className="p-4 border rounded-lg space-y-3 relative">
              {familyMembers.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 h-8 w-8 text-muted-foreground hover:text-destructive"
                  onClick={() => removeFamilyMember(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs">Names / Name</Label>
                  <Input
                    value={member.name}
                    onChange={(e) => updateFamilyMember(index, "name", e.target.value)}
                    placeholder="Full name"
                    className="h-9"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Date of Birth / Geboortedatum</Label>
                  <Input
                    type="date"
                    value={member.dateOfBirth}
                    onChange={(e) => updateFamilyMember(index, "dateOfBirth", e.target.value)}
                    className="h-9"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Allergies / Allergie</Label>
                  <Input
                    value={member.allergies}
                    onChange={(e) => updateFamilyMember(index, "allergies", e.target.value)}
                    placeholder="Any allergies"
                    className="h-9"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Other / Ander</Label>
                  <Input
                    value={member.other}
                    onChange={(e) => updateFamilyMember(index, "other", e.target.value)}
                    placeholder="Other info"
                    className="h-9"
                  />
                </div>
              </div>
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addFamilyMember}
            className="w-full"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Family Member / Voeg Familielid By
          </Button>
        </CardContent>
      </Card>

      {/* Consent */}
      <Card>
        <CardContent className="py-4">
          <div className="flex items-start gap-3">
            <Checkbox
              id="consent"
              checked={formData.consent}
              onCheckedChange={(checked) => updateField("consent", checked as boolean)}
            />
            <label htmlFor="consent" className="text-sm text-muted-foreground leading-relaxed">
              I consent to the collection and processing of my personal and medical information for the purpose of receiving healthcare services at SandMedic Healthcare. / Ek gee toestemming vir die versameling en verwerking van my persoonlike en mediese inligting vir die doel om gesondheidsorgdienste by SandMedic Healthcare te ontvang.
            </label>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
