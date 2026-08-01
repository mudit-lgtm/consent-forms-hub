import type { Block, ConsentTemplate } from "./template-types";
import type { FormValues } from "./form-engine";
import { formatDocDate, type DateStyle } from "./date-format";

const vs = (values: FormValues | undefined, id: string, style: DateStyle = "intl") =>
  formatDocDate(String(values?.[id] ?? "").trim(), style);

const FOOTER =
  "This document is a general template and does not constitute legal or medical advice. Consult a qualified professional for advice specific to your situation and jurisdiction. Free template from consentforms.xyz";

/* ------------------------------- PDF ------------------------------- */

export async function downloadPdf(tpl: ConsentTemplate, values?: FormValues) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  const M = 18;
  const W = 210 - M * 2;
  let y = M;

  const pageBreak = (needed: number) => {
    if (y + needed > 297 - M - 14) {
      doc.addPage();
      y = M;
    }
  };

  const text = (str: string, size: number, style: "normal" | "bold", lead: number) => {
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    const lines = doc.splitTextToSize(str, W) as string[];
    for (const line of lines) {
      pageBreak(lead);
      doc.text(line, M, y);
      y += lead;
    }
  };

  // Header
  doc.setFillColor(31, 71, 62);
  doc.rect(0, 0, 210, 26, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text(tpl.title, M, 13);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text(tpl.subtitle, M, 20);
  doc.setTextColor(20, 20, 20);
  y = 38;

  tpl.blocks.forEach((b, bi) => {
    const id = `b${bi}`;
    switch (b.t) {
      case "h":
        y += 3;
        pageBreak(10);
        text(b.text.toUpperCase(), 11, "bold", 6);
        doc.setDrawColor(200, 200, 200);
        doc.line(M, y - 3.5, M + W, y - 3.5);
        y += 2;
        break;
      case "p":
        text(b.text, 10, "normal", 5.2);
        y += 1.5;
        break;
      case "check":
        pageBreak(8);
        doc.setDrawColor(90, 90, 90);
        doc.rect(M, y - 3.4, 4, 4);
        if (values?.[id] === true) {
          doc.setFont("helvetica", "bold");
          doc.setFontSize(9);
          doc.text("X", M + 0.9, y - 0.4);
        }
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        {
          const lines = doc.splitTextToSize(b.text, W - 8) as string[];
          for (const line of lines) {
            doc.text(line, M + 7, y);
            y += 5.2;
            if (y > 297 - M - 14) {
              doc.addPage();
              y = M;
            }
          }
        }
        y += 1;
        break;
      case "field": {
        pageBreak(12);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.text(b.label, M, y);
        const v = vs(values, id, tpl.dateStyle);
        if (v) {
          doc.setFontSize(10.5);
          doc.setFont("helvetica", "bold");
          doc.text(doc.splitTextToSize(v, W)[0] as string, M, y + 4.6);
          doc.setFont("helvetica", "normal");
        }
        doc.setDrawColor(140, 140, 140);
        doc.line(M, y + 5.5, M + W, y + 5.5);
        y += 12;
        break;
      }
      case "sig": {
        pageBreak(20);
        const name = vs(values, id, tpl.dateStyle);
        const date = vs(values, `${id}-date`, tpl.dateStyle);
        if (name || date) {
          doc.setFont("times", "italic");
          doc.setFontSize(13);
          if (name) doc.text(name, M + 1, y + 6.5);
          doc.setFont("helvetica", "normal");
          doc.setFontSize(10);
          if (date) doc.text(date, M + W * 0.65 + 1, y + 6.5);
        }
        doc.setDrawColor(60, 60, 60);
        doc.line(M, y + 8, M + W * 0.55, y + 8);
        doc.line(M + W * 0.65, y + 8, M + W, y + 8);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.text(`${b.label} — signature`, M, y + 13);
        doc.text("Date", M + W * 0.65, y + 13);
        y += 22;
        break;
      }
    }
  });


  // Footer disclaimer on every page
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(7.2);
    doc.setTextColor(110, 110, 110);
    const lines = doc.splitTextToSize(FOOTER, W) as string[];
    let fy = 297 - M - lines.length * 3 + 1;
    for (const line of lines) {
      doc.text(line, M, fy);
      fy += 3;
    }
    doc.text(`Page ${p} of ${pages}`, M + W, 297 - M + 1, { align: "right" });
  }

  doc.save(`${tpl.fileStem}.pdf`);
}

/* ------------------------------- DOCX ------------------------------- */

export async function downloadDocx(tpl: ConsentTemplate, values?: FormValues) {
  const [
    { Document, Packer, Paragraph, TextRun, BorderStyle, AlignmentType, Footer, HeadingLevel },
    { saveAs },
  ] = await Promise.all([import("docx"), import("file-saver")]);

  const underline = {
    bottom: { style: BorderStyle.SINGLE, size: 6, color: "999999", space: 2 },
  };

  const children: InstanceType<typeof Paragraph>[] = [
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 80 },
      children: [new TextRun({ text: tpl.title, bold: true, size: 32, font: "Arial" })],
    }),
    new Paragraph({
      spacing: { after: 320 },
      border: underline,
      children: [new TextRun({ text: tpl.subtitle, size: 20, font: "Arial", color: "555555" })],
    }),
  ];

  const run = (text: string, opts: Record<string, unknown> = {}) =>
    new TextRun({ text, font: "Arial", size: 22, ...opts });

  (tpl.blocks as Block[]).forEach((b, bi) => {
    const id = `b${bi}`;
    switch (b.t) {
      case "h":
        children.push(
          new Paragraph({
            spacing: { before: 320, after: 120 },
            border: underline,
            children: [run(b.text.toUpperCase(), { bold: true, size: 22 })],
          }),
        );
        break;
      case "p":
        children.push(new Paragraph({ spacing: { after: 160 }, children: [run(b.text)] }));
        break;
      case "check":
        children.push(
          new Paragraph({
            spacing: { after: 120 },
            indent: { left: 360, hanging: 360 },
            children: [
              run(`${values?.[id] === true ? "\u2612" : "\u2610"}\u00A0\u00A0${b.text}`),
            ],
          }),
        );
        break;
      case "field":
        children.push(
          new Paragraph({
            spacing: { before: 120, after: 40 },
            children: [run(b.label, { size: 18, color: "555555" })],
          }),
          new Paragraph({
            spacing: { after: 200 },
            border: underline,
            children: [run(vs(values, id, tpl.dateStyle) || " ", { bold: !!vs(values, id, tpl.dateStyle) })],
          }),
        );
        break;
      case "sig":
        children.push(
          new Paragraph({
            spacing: { before: 320 },
            border: underline,
            children: [run(vs(values, id, tpl.dateStyle) || " ", { italics: true, size: 26 })],
          }),
          new Paragraph({
            spacing: { after: 240 },
            children: [run(`${b.label} — signature`, { size: 18, color: "555555" })],
          }),
          new Paragraph({
            border: underline,
            children: [run(vs(values, `${id}-date`, tpl.dateStyle) || " ")],
          }),
          new Paragraph({
            spacing: { after: 240 },
            children: [run("Date", { size: 18, color: "555555" })],
          }),
        );
        break;
    }
  });


  const doc = new Document({
    styles: { default: { document: { run: { font: "Arial", size: 22 } } } },
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 },
            margin: { top: 1134, right: 1134, bottom: 1134, left: 1134 },
          },
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.LEFT,
                children: [
                  new TextRun({ text: FOOTER, font: "Arial", size: 14, italics: true, color: "777777" }),
                ],
              }),
            ],
          }),
        },
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `${tpl.fileStem}.docx`);
}
