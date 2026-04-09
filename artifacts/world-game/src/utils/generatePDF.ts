import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function generatePDF(elementId: string, filename = "Spaceship_Earth_Debrief.pdf"): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) throw new Error(`Element #${elementId} not found`);

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#060e10",
    logging: false,
    allowTaint: true,
  });

  const imgData = canvas.toDataURL("image/png");
  const imgWidth = canvas.width / 2;
  const imgHeight = canvas.height / 2;

  const pxToMm = 0.264583;
  const pdfW = imgWidth * pxToMm;
  const pdfH = imgHeight * pxToMm;

  const pdf = new jsPDF({
    orientation: pdfW > pdfH ? "landscape" : "portrait",
    unit: "mm",
    format: [pdfW, pdfH],
  });

  pdf.addImage(imgData, "PNG", 0, 0, pdfW, pdfH);
  pdf.save(filename);
}
