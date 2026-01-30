import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { format } from "date-fns";

interface FamilyMember {
  name: string;
  dateOfBirth: string;
  allergies: string;
  other: string;
}

interface PatientData {
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  id_number: string;
  date_of_birth: string;
  gender: string;
  address: string;
  medical_aid_name: string;
  medical_aid_number: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
  emergency_contact_relationship: string;
  allergies: string;
  chronic_conditions: string;
  notes: string;
  service_name: string;
  appointment_date: string;
  appointment_time: string;
  department: string;
  // Extended fields
  title?: string;
  occupation?: string;
  home_language?: string;
  marital_status?: string;
  tel_home?: string;
  tel_business?: string;
  resp_surname?: string;
  resp_first_names?: string;
  resp_title?: string;
  resp_id_number?: string;
  resp_home_address?: string;
  resp_home_code?: string;
  resp_postal_address?: string;
  resp_postal_code?: string;
  resp_employer?: string;
  resp_work_address?: string;
  resp_work_code?: string;
  resp_tel_home?: string;
  resp_tel_business?: string;
  resp_cell?: string;
  resp_email?: string;
  member_name?: string;
  member_id_number?: string;
  medical_tel_home?: string;
  medical_tel_business?: string;
  medical_cell?: string;
  nearest_address?: string;
  nearest_code?: string;
  nearest_tel_home?: string;
  nearest_tel_business?: string;
  referred_by_name?: string;
  referred_by_tel?: string;
  family_members?: FamilyMember[];
}

export function generateMedicalFormPDF(data: PatientData): Blob {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;

  // Header
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("SandMedic Healthcare", pageWidth / 2, 20, { align: "center" });
  
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("MEDICAL FILE / MEDIESE LÊER", pageWidth / 2, 28, { align: "center" });
  
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text(`Generated: ${format(new Date(), "dd MMMM yyyy HH:mm")}`, pageWidth - margin, 28, { align: "right" });

  let yPos = 36;

  // Appointment Details
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("Appointment Details / Afspraakbesonderhede", margin, yPos);
  yPos += 4;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Service / Diens:", data.service_name],
      ["Department / Afdeling:", data.department.replace("_", " ").toUpperCase()],
      ["Date / Datum:", data.appointment_date ? format(new Date(data.appointment_date), "dd MMMM yyyy") : "TBC"],
      ["Time / Tyd:", data.appointment_time || "TBC"],
    ],
    theme: "plain",
    styles: { fontSize: 8, cellPadding: 1.5 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 45 },
      1: { cellWidth: 80 },
    },
    margin: { left: margin },
  });

  yPos = (doc as any).lastAutoTable.finalY + 6;

  // Section 1: Patient Details
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("1. Patient Details / Pasiënt Besonderhede", margin, yPos);
  yPos += 4;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Surname / Van:", data.last_name],
      ["First Names / Voorname:", data.first_name],
      ["Title / Titel:", data.title || "N/A"],
      ["Date of Birth / Geboortedatum:", data.date_of_birth ? format(new Date(data.date_of_birth), "dd MMMM yyyy") : "N/A"],
      ["I.D. Number / I.D. Nommer:", data.id_number || "N/A"],
      ["Occupation / Beroep:", data.occupation || "N/A"],
      ["Home Language / Huistaal:", data.home_language || "N/A"],
      ["Marital Status / Huwelikstatus:", data.marital_status || "N/A"],
      ["Tel. (H):", data.tel_home || "N/A"],
      ["Tel. (B):", data.tel_business || "N/A"],
      ["Cell / Sel:", data.phone],
      ["E-mail / E-pos:", data.email || "N/A"],
    ],
    theme: "plain",
    styles: { fontSize: 8, cellPadding: 1.5 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 45 },
      1: { cellWidth: 100 },
    },
    margin: { left: margin },
  });

  yPos = (doc as any).lastAutoTable.finalY + 6;

  // Section 2: Person Responsible for Account
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("2. Person Responsible for Account / Persoon Verantwoordelik vir Rekening", margin, yPos);
  yPos += 4;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Surname / Van:", data.resp_surname || "Same as patient"],
      ["First Names / Voorname:", data.resp_first_names || "N/A"],
      ["Title / Titel:", data.resp_title || "N/A"],
      ["I.D. Number / I.D. Nommer:", data.resp_id_number || "N/A"],
      ["Home Address / Woonadres:", data.resp_home_address || "N/A"],
      ["Code / Kode:", data.resp_home_code || "N/A"],
      ["Postal Address / Posadres:", data.resp_postal_address || "N/A"],
      ["Code / Kode:", data.resp_postal_code || "N/A"],
      ["Employer / Werkgewer:", data.resp_employer || "N/A"],
      ["Work Address / Werksadres:", data.resp_work_address || "N/A"],
      ["Code / Kode:", data.resp_work_code || "N/A"],
      ["Tel. (H):", data.resp_tel_home || "N/A"],
      ["Tel. (B):", data.resp_tel_business || "N/A"],
      ["Cell / Sel:", data.resp_cell || "N/A"],
      ["E-Mail / E-Pos:", data.resp_email || "N/A"],
    ],
    theme: "plain",
    styles: { fontSize: 8, cellPadding: 1.5 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 45 },
      1: { cellWidth: 100 },
    },
    margin: { left: margin },
  });

  yPos = (doc as any).lastAutoTable.finalY + 6;

  // Check if we need a new page
  if (yPos > 250) {
    doc.addPage();
    yPos = 20;
  }

  // Section 3: Medical Aid
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("3. Medical Aid / Mediese Fonds", margin, yPos);
  yPos += 4;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Name / Naam:", data.medical_aid_name || "Private / Cash"],
      ["Number / Nommer:", data.medical_aid_number || "N/A"],
      ["Member's Name / Hooflid se Naam:", data.member_name || "N/A"],
      ["I.D. No. / I.D. Nr.:", data.member_id_number || "N/A"],
      ["Tel. (H):", data.medical_tel_home || "N/A"],
      ["Tel. (B):", data.medical_tel_business || "N/A"],
      ["Cell / Sel:", data.medical_cell || "N/A"],
    ],
    theme: "plain",
    styles: { fontSize: 8, cellPadding: 1.5 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 45 },
      1: { cellWidth: 100 },
    },
    margin: { left: margin },
  });

  yPos = (doc as any).lastAutoTable.finalY + 6;

  // Section 4: Nearest Family/Friend
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("4. Nearest Family / Friend / Naaste Familie / Vriend", margin, yPos);
  yPos += 4;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Name / Naam:", data.emergency_contact_name || "N/A"],
      ["Relationship / Verwantskap:", data.emergency_contact_relationship || "N/A"],
      ["Address / Adres:", data.nearest_address || "N/A"],
      ["Code / Kode:", data.nearest_code || "N/A"],
      ["Tel. (H):", data.nearest_tel_home || "N/A"],
      ["Tel. (B):", data.nearest_tel_business || "N/A"],
      ["Cell / Sel:", data.emergency_contact_phone || "N/A"],
    ],
    theme: "plain",
    styles: { fontSize: 8, cellPadding: 1.5 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 45 },
      1: { cellWidth: 100 },
    },
    margin: { left: margin },
  });

  yPos = (doc as any).lastAutoTable.finalY + 6;

  // Check if we need a new page
  if (yPos > 250) {
    doc.addPage();
    yPos = 20;
  }

  // Section 5: Referred By
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("5. Referred By / Verwys Deur", margin, yPos);
  yPos += 4;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Name / Naam:", data.referred_by_name || "N/A"],
      ["Tel:", data.referred_by_tel || "N/A"],
    ],
    theme: "plain",
    styles: { fontSize: 8, cellPadding: 1.5 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 45 },
      1: { cellWidth: 100 },
    },
    margin: { left: margin },
  });

  yPos = (doc as any).lastAutoTable.finalY + 6;

  // Section 6: Family Details
  if (data.family_members && data.family_members.length > 0) {
    const validMembers = data.family_members.filter(m => m.name.trim());
    if (validMembers.length > 0) {
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.text("6. Family Details / Familie Besonderhede", margin, yPos);
      yPos += 4;

      autoTable(doc, {
        startY: yPos,
        head: [["Names / Name", "Date of Birth / Geboortedatum", "Allergies / Allergie", "Other / Ander"]],
        body: validMembers.map(m => [
          m.name,
          m.dateOfBirth ? format(new Date(m.dateOfBirth), "dd/MM/yyyy") : "N/A",
          m.allergies || "None",
          m.other || "N/A"
        ]),
        theme: "striped",
        styles: { fontSize: 8, cellPadding: 2 },
        headStyles: { fillColor: [70, 70, 70], fontStyle: "bold" },
        margin: { left: margin, right: margin },
      });

      yPos = (doc as any).lastAutoTable.finalY + 6;
    }
  }

  // Additional notes
  if (data.notes || data.allergies || data.chronic_conditions) {
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }

    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("Additional Information / Bykomende Inligting", margin, yPos);
    yPos += 4;

    const additionalRows: string[][] = [];
    if (data.allergies) additionalRows.push(["Allergies / Allergieë:", data.allergies]);
    if (data.chronic_conditions) additionalRows.push(["Chronic Conditions:", data.chronic_conditions]);
    if (data.notes) additionalRows.push(["Notes / Notas:", data.notes]);

    if (additionalRows.length > 0) {
      autoTable(doc, {
        startY: yPos,
        head: [],
        body: additionalRows,
        theme: "plain",
        styles: { fontSize: 8, cellPadding: 1.5 },
        columnStyles: {
          0: { fontStyle: "bold", cellWidth: 45 },
          1: { cellWidth: 130 },
        },
        margin: { left: margin },
      });
    }
  }

  // Footer
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setFontSize(7);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(128);
  doc.text("This document is confidential and intended for healthcare purposes only.", pageWidth / 2, pageHeight - 12, { align: "center" });
  doc.text("© SandMedic Healthcare", pageWidth / 2, pageHeight - 8, { align: "center" });

  return doc.output("blob");
}

export function downloadMedicalFormPDF(data: PatientData, filename?: string): void {
  const blob = generateMedicalFormPDF(data);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  const defaultFilename = `Medical_Form_${data.last_name}_${data.first_name}_${format(new Date(), "yyyyMMdd")}.pdf`;
  link.download = filename || defaultFilename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
