import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronRight, ChevronLeft, Shield, CheckCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const steps = [
  { id: 1, title: "Patient Details" },
  { id: 2, title: "Account Holder" },
  { id: 3, title: "Medical Aid" },
  { id: 4, title: "Emergency Contact" },
  { id: 5, title: "Medical History" },
];

export default function PatientIntakeForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Patient Details
    firstName: "",
    lastName: "",
    idNumber: "",
    dateOfBirth: "",
    gender: "",
    phone: "",
    email: "",
    address: "",
    
    // Account Holder
    accountHolderSame: true,
    ahFirstName: "",
    ahLastName: "",
    ahIdNumber: "",
    ahPhone: "",
    ahRelationship: "",
    
    // Medical Aid
    hasMedicalAid: "",
    medicalAidName: "",
    memberNumber: "",
    dependantCode: "",
    
    // Emergency Contact
    emergencyName: "",
    emergencyPhone: "",
    emergencyRelationship: "",
    
    // Medical History
    allergies: "",
    currentMedications: "",
    chronicConditions: "",
    previousSurgeries: "",
    familyHistory: "",
    
    // Consent
    consent: false,
    privacyAcknowledged: false,
  });

  const updateField = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    if (!formData.consent || !formData.privacyAcknowledged) {
      toast({
        title: "Consent Required",
        description: "Please acknowledge the consent and privacy statements to continue.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Form Submitted Successfully",
      description: "Thank you for completing the patient intake form. Our team will review your information.",
    });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-primary-light py-12 md:py-16">
        <div className="medical-container">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Patient Intake Form
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Complete this secure form before your appointment. Your information is kept confidential in accordance with medical privacy regulations.
            </p>
          </div>
        </div>
      </section>

      {/* Step Indicator */}
      <section className="py-8 bg-background border-b border-border">
        <div className="medical-container">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                      currentStep >= step.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {currentStep > step.id ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : (
                      step.id
                    )}
                  </div>
                  <span
                    className={`hidden md:block text-xs mt-2 text-center ${
                      currentStep >= step.id
                        ? "text-primary font-medium"
                        : "text-muted-foreground"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-12 md:w-24 h-1 mx-2 rounded ${
                      currentStep > step.id ? "bg-primary" : "bg-secondary"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="section-padding bg-background">
        <div className="medical-container">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-xl border border-border p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-6">
                {steps[currentStep - 1].title}
              </h2>

              {/* Step 1: Patient Details */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => updateField("firstName", e.target.value)}
                        placeholder="Enter first name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => updateField("lastName", e.target.value)}
                        placeholder="Enter last name"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="idNumber">ID Number *</Label>
                      <Input
                        id="idNumber"
                        value={formData.idNumber}
                        onChange={(e) => updateField("idNumber", e.target.value)}
                        placeholder="Enter ID number"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={(e) => updateField("dateOfBirth", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender *</Label>
                    <Select value={formData.gender} onValueChange={(value) => updateField("gender", value)}>
                      <SelectTrigger id="gender">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                        <SelectItem value="prefer-not">Prefer not to say</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        placeholder="e.g., 067 818 4734"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Residential Address</Label>
                    <Textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => updateField("address", e.target.value)}
                      placeholder="Enter your full address"
                      rows={3}
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Account Holder */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="accountHolderSame"
                      checked={formData.accountHolderSame}
                      onCheckedChange={(checked) => updateField("accountHolderSame", checked as boolean)}
                    />
                    <Label htmlFor="accountHolderSame">
                      I am the account holder (same as patient)
                    </Label>
                  </div>
                  
                  {!formData.accountHolderSame && (
                    <>
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="ahFirstName">Account Holder First Name *</Label>
                          <Input
                            id="ahFirstName"
                            value={formData.ahFirstName}
                            onChange={(e) => updateField("ahFirstName", e.target.value)}
                            placeholder="Enter first name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="ahLastName">Account Holder Last Name *</Label>
                          <Input
                            id="ahLastName"
                            value={formData.ahLastName}
                            onChange={(e) => updateField("ahLastName", e.target.value)}
                            placeholder="Enter last name"
                          />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="ahIdNumber">ID Number *</Label>
                          <Input
                            id="ahIdNumber"
                            value={formData.ahIdNumber}
                            onChange={(e) => updateField("ahIdNumber", e.target.value)}
                            placeholder="Enter ID number"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="ahPhone">Phone Number *</Label>
                          <Input
                            id="ahPhone"
                            type="tel"
                            value={formData.ahPhone}
                            onChange={(e) => updateField("ahPhone", e.target.value)}
                            placeholder="Phone number"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="ahRelationship">Relationship to Patient *</Label>
                        <Select value={formData.ahRelationship} onValueChange={(value) => updateField("ahRelationship", value)}>
                          <SelectTrigger id="ahRelationship">
                            <SelectValue placeholder="Select relationship" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="parent">Parent</SelectItem>
                            <SelectItem value="spouse">Spouse</SelectItem>
                            <SelectItem value="sibling">Sibling</SelectItem>
                            <SelectItem value="child">Child</SelectItem>
                            <SelectItem value="guardian">Guardian</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Step 3: Medical Aid */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="hasMedicalAid">Do you have medical aid? *</Label>
                    <Select value={formData.hasMedicalAid} onValueChange={(value) => updateField("hasMedicalAid", value)}>
                      <SelectTrigger id="hasMedicalAid">
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">Yes</SelectItem>
                        <SelectItem value="no">No (Private/Cash patient)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {formData.hasMedicalAid === "yes" && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="medicalAidName">Medical Aid Name *</Label>
                        <Input
                          id="medicalAidName"
                          value={formData.medicalAidName}
                          onChange={(e) => updateField("medicalAidName", e.target.value)}
                          placeholder="e.g., Discovery, Bonitas, Momentum"
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="memberNumber">Member Number *</Label>
                          <Input
                            id="memberNumber"
                            value={formData.memberNumber}
                            onChange={(e) => updateField("memberNumber", e.target.value)}
                            placeholder="Enter member number"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="dependantCode">Dependant Code</Label>
                          <Input
                            id="dependantCode"
                            value={formData.dependantCode}
                            onChange={(e) => updateField("dependantCode", e.target.value)}
                            placeholder="If applicable"
                          />
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Step 4: Emergency Contact */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="emergencyName">Emergency Contact Name *</Label>
                    <Input
                      id="emergencyName"
                      value={formData.emergencyName}
                      onChange={(e) => updateField("emergencyName", e.target.value)}
                      placeholder="Full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyPhone">Emergency Contact Phone *</Label>
                    <Input
                      id="emergencyPhone"
                      type="tel"
                      value={formData.emergencyPhone}
                      onChange={(e) => updateField("emergencyPhone", e.target.value)}
                      placeholder="Phone number"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyRelationship">Relationship to Patient *</Label>
                    <Select value={formData.emergencyRelationship} onValueChange={(value) => updateField("emergencyRelationship", value)}>
                      <SelectTrigger id="emergencyRelationship">
                        <SelectValue placeholder="Select relationship" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="spouse">Spouse/Partner</SelectItem>
                        <SelectItem value="parent">Parent</SelectItem>
                        <SelectItem value="sibling">Sibling</SelectItem>
                        <SelectItem value="child">Child</SelectItem>
                        <SelectItem value="friend">Friend</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Step 5: Medical History */}
              {currentStep === 5 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="allergies">Known Allergies</Label>
                    <Textarea
                      id="allergies"
                      value={formData.allergies}
                      onChange={(e) => updateField("allergies", e.target.value)}
                      placeholder="List any allergies to medications, food, or other substances (or type 'None')"
                      rows={2}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currentMedications">Current Medications</Label>
                    <Textarea
                      id="currentMedications"
                      value={formData.currentMedications}
                      onChange={(e) => updateField("currentMedications", e.target.value)}
                      placeholder="List any medications you are currently taking (or type 'None')"
                      rows={2}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="chronicConditions">Chronic Conditions</Label>
                    <Textarea
                      id="chronicConditions"
                      value={formData.chronicConditions}
                      onChange={(e) => updateField("chronicConditions", e.target.value)}
                      placeholder="List any chronic conditions (e.g., diabetes, hypertension, asthma)"
                      rows={2}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="previousSurgeries">Previous Surgeries</Label>
                    <Textarea
                      id="previousSurgeries"
                      value={formData.previousSurgeries}
                      onChange={(e) => updateField("previousSurgeries", e.target.value)}
                      placeholder="List any previous surgeries and approximate dates"
                      rows={2}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="familyHistory">Family Medical History</Label>
                    <Textarea
                      id="familyHistory"
                      value={formData.familyHistory}
                      onChange={(e) => updateField("familyHistory", e.target.value)}
                      placeholder="List any significant family medical history"
                      rows={2}
                    />
                  </div>

                  <div className="pt-4 space-y-4 border-t border-border">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="consent"
                        checked={formData.consent}
                        onCheckedChange={(checked) => updateField("consent", checked as boolean)}
                      />
                      <Label htmlFor="consent" className="text-sm leading-relaxed">
                        I consent to receive medical treatment and authorize SandMedic Healthcare to provide necessary medical services. *
                      </Label>
                    </div>
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="privacyAcknowledged"
                        checked={formData.privacyAcknowledged}
                        onCheckedChange={(checked) => updateField("privacyAcknowledged", checked as boolean)}
                      />
                      <Label htmlFor="privacyAcknowledged" className="text-sm leading-relaxed">
                        I acknowledge that my information will be kept confidential and used only for medical purposes in accordance with privacy regulations. *
                      </Label>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between mt-8 pt-6 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  Previous
                </Button>
                {currentStep < steps.length ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="bg-primary hover:bg-primary-dark text-primary-foreground"
                  >
                    Next
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={handleSubmit}
                    className="bg-accent hover:bg-accent-dark text-accent-foreground"
                  >
                    Submit Form
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Notice */}
      <section className="py-12 bg-primary-light">
        <div className="medical-container">
          <div className="flex items-start gap-4 max-w-3xl mx-auto">
            <Shield className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Your Privacy is Protected
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                All information provided is encrypted and stored securely. Your medical data is handled with strict confidentiality and used only for the purpose of providing you with healthcare services.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
