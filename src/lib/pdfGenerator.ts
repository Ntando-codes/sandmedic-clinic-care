import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { format } from "date-fns";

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
}

export function generateMedicalFormPDF(data: PatientData): Blob {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;

  // Header
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text("SandMedic Healthcare", pageWidth / 2, 25, { align: "center" });
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Professional Healthcare Services", pageWidth / 2, 32, { align: "center" });
  doc.text("Tel: +27 12 345 6789 | Email: info@sandmedic.co.za", pageWidth / 2, 38, { align: "center" });

  // Title
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("PATIENT MEDICAL FILE", pageWidth / 2, 50, { align: "center" });

  // Generated date
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text(`Generated: ${format(new Date(), "dd MMMM yyyy HH:mm")}`, pageWidth - margin, 50, { align: "right" });

  let yPos = 60;

  // Appointment Details
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Appointment Details", margin, yPos);
  yPos += 6;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Service:", data.service_name],
      ["Department:", data.department.replace("_", " ").toUpperCase()],
      ["Date:", data.appointment_date ? format(new Date(data.appointment_date), "dd MMMM yyyy") : "TBC"],
      ["Time:", data.appointment_time || "TBC"],
    ],
    theme: "plain",
    styles: { fontSize: 9, cellPadding: 2 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 40 },
      1: { cellWidth: 100 },
    },
    margin: { left: margin },
  });

  yPos = (doc as any).lastAutoTable.finalY + 10;

  // Patient Information
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Patient Information", margin, yPos);
  yPos += 6;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Full Name:", `${data.first_name} ${data.last_name}`],
      ["Phone:", data.phone],
      ["Email:", data.email || "N/A"],
      ["ID Number:", data.id_number || "N/A"],
      ["Date of Birth:", data.date_of_birth ? format(new Date(data.date_of_birth), "dd MMMM yyyy") : "N/A"],
      ["Gender:", data.gender || "N/A"],
      ["Address:", data.address || "N/A"],
    ],
    theme: "plain",
    styles: { fontSize: 9, cellPadding: 2 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 40 },
      1: { cellWidth: 130 },
    },
    margin: { left: margin },
  });

  yPos = (doc as any).lastAutoTable.finalY + 10;

  // Medical Aid
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Medical Aid", margin, yPos);
  yPos += 6;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Medical Aid:", data.medical_aid_name || "Private / Cash"],
      ["Member Number:", data.medical_aid_number || "N/A"],
    ],
    theme: "plain",
    styles: { fontSize: 9, cellPadding: 2 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 40 },
      1: { cellWidth: 100 },
    },
    margin: { left: margin },
  });

  yPos = (doc as any).lastAutoTable.finalY + 10;

  // Emergency Contact
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Emergency Contact", margin, yPos);
  yPos += 6;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Name:", data.emergency_contact_name || "N/A"],
      ["Phone:", data.emergency_contact_phone || "N/A"],
      ["Relationship:", data.emergency_contact_relationship || "N/A"],
    ],
    theme: "plain",
    styles: { fontSize: 9, cellPadding: 2 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 40 },
      1: { cellWidth: 100 },
    },
    margin: { left: margin },
  });

  yPos = (doc as any).lastAutoTable.finalY + 10;

  // Medical History
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Medical History", margin, yPos);
  yPos += 6;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Allergies:", data.allergies || "None reported"],
      ["Chronic Conditions:", data.chronic_conditions || "None reported"],
      ["Additional Notes:", data.notes || "None"],
    ],
    theme: "plain",
    styles: { fontSize: 9, cellPadding: 2 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 40 },
      1: { cellWidth: 130 },
    },
    margin: { left: margin },
  });

  // Footer
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(128);
  doc.text("This document is confidential and intended for healthcare purposes only.", pageWidth / 2, pageHeight - 15, { align: "center" });
  doc.text("© SandMedic Healthcare", pageWidth / 2, pageHeight - 10, { align: "center" });

  return doc.output("blob");
}

export function downloadMedicalFormPDF(data: PatientData, filename?: string): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;

  // Header
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text("SandMedic Healthcare", pageWidth / 2, 25, { align: "center" });
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Professional Healthcare Services", pageWidth / 2, 32, { align: "center" });
  doc.text("Tel: +27 12 345 6789 | Email: info@sandmedic.co.za", pageWidth / 2, 38, { align: "center" });

  // Title
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("PATIENT MEDICAL FILE", pageWidth / 2, 50, { align: "center" });

  // Generated date
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text(`Generated: ${format(new Date(), "dd MMMM yyyy HH:mm")}`, pageWidth - margin, 50, { align: "right" });

  let yPos = 60;

  // Appointment Details
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Appointment Details", margin, yPos);
  yPos += 6;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Service:", data.service_name],
      ["Department:", data.department.replace("_", " ").toUpperCase()],
      ["Date:", data.appointment_date ? format(new Date(data.appointment_date), "dd MMMM yyyy") : "TBC"],
      ["Time:", data.appointment_time || "TBC"],
    ],
    theme: "plain",
    styles: { fontSize: 9, cellPadding: 2 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 40 },
      1: { cellWidth: 100 },
    },
    margin: { left: margin },
  });

  yPos = (doc as any).lastAutoTable.finalY + 10;

  // Patient Information
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Patient Information", margin, yPos);
  yPos += 6;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Full Name:", `${data.first_name} ${data.last_name}`],
      ["Phone:", data.phone],
      ["Email:", data.email || "N/A"],
      ["ID Number:", data.id_number || "N/A"],
      ["Date of Birth:", data.date_of_birth ? format(new Date(data.date_of_birth), "dd MMMM yyyy") : "N/A"],
      ["Gender:", data.gender || "N/A"],
      ["Address:", data.address || "N/A"],
    ],
    theme: "plain",
    styles: { fontSize: 9, cellPadding: 2 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 40 },
      1: { cellWidth: 130 },
    },
    margin: { left: margin },
  });

  yPos = (doc as any).lastAutoTable.finalY + 10;

  // Medical Aid
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Medical Aid", margin, yPos);
  yPos += 6;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Medical Aid:", data.medical_aid_name || "Private / Cash"],
      ["Member Number:", data.medical_aid_number || "N/A"],
    ],
    theme: "plain",
    styles: { fontSize: 9, cellPadding: 2 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 40 },
      1: { cellWidth: 100 },
    },
    margin: { left: margin },
  });

  yPos = (doc as any).lastAutoTable.finalY + 10;

  // Emergency Contact
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Emergency Contact", margin, yPos);
  yPos += 6;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Name:", data.emergency_contact_name || "N/A"],
      ["Phone:", data.emergency_contact_phone || "N/A"],
      ["Relationship:", data.emergency_contact_relationship || "N/A"],
    ],
    theme: "plain",
    styles: { fontSize: 9, cellPadding: 2 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 40 },
      1: { cellWidth: 100 },
    },
    margin: { left: margin },
  });

  yPos = (doc as any).lastAutoTable.finalY + 10;

  // Medical History
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("Medical History", margin, yPos);
  yPos += 6;

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: [
      ["Allergies:", data.allergies || "None reported"],
      ["Chronic Conditions:", data.chronic_conditions || "None reported"],
      ["Additional Notes:", data.notes || "None"],
    ],
    theme: "plain",
    styles: { fontSize: 9, cellPadding: 2 },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 40 },
      1: { cellWidth: 130 },
    },
    margin: { left: margin },
  });

  // Footer
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(128);
  doc.text("This document is confidential and intended for healthcare purposes only.", pageWidth / 2, pageHeight - 15, { align: "center" });
  doc.text("© SandMedic Healthcare", pageWidth / 2, pageHeight - 10, { align: "center" });

  const defaultFilename = `Medical_Form_${data.last_name}_${data.first_name}_${format(new Date(), "yyyyMMdd")}.pdf`;
  doc.save(filename || defaultFilename);
}
