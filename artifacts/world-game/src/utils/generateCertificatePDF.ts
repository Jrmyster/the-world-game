/**
 * generateCertificatePDF — Like generatePDF but uses a higher render scale
 * and does not override the element's background colour, so the certificate's
 * own dark background is preserved in the PDF output.
 */

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function generateCertificatePDF(
  elementId: string,
  filename = "Certificate_of_Cooperation.pdf",
): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) throw new Error(`Element #${elementId} not found`);

  const canvas = await html2canvas(element, {
    scale: 3,
    useCORS: true,
    backgroundColor: null,
    logging: false,
    allowTaint: true,
  });

  const imgData = canvas.toDataURL("image/png");
  const imgWidth = canvas.width / 3;
  const imgHeight = canvas.height / 3;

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
