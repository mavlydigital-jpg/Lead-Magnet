import { NextRequest, NextResponse } from "next/server";
import { jsPDF } from "jspdf";

import { plans } from "@/lib/store";

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id || !plans.has(id)) {
    return NextResponse.json({ error: "Plan not found" }, { status: 404 });
  }

  const { form, plan } = plans.get(id)!;

  // Build PDF
  const doc = new jsPDF({ unit: "mm", format: "letter" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = 20;

  const checkPage = (needed: number) => {
    if (y + needed > 260) {
      doc.addPage();
      y = 20;
    }
  };

  // Header bar
  doc.setFillColor(27, 42, 74); // navy
  doc.rect(0, 0, pageWidth, 35, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text("MAVLY SOLUTIONS", margin, 16);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(46, 139, 139); // teal
  doc.text("Kitchen & Bath Growth Experts", margin, 24);
  y = 45;

  // Title
  doc.setTextColor(27, 42, 74);
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  const titleLines = doc.splitTextToSize(plan.headline, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 5;

  // Divider
  doc.setDrawColor(46, 139, 139);
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageWidth - margin, y);
  y += 8;

  // Snapshot
  doc.setFillColor(240, 245, 245);
  const snapLines = doc.splitTextToSize(plan.snapshot, contentWidth - 10);
  const snapHeight = snapLines.length * 5 + 10;
  doc.roundedRect(margin, y, contentWidth, snapHeight, 2, 2, "F");
  doc.setTextColor(80, 80, 80);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(snapLines, margin + 5, y + 7);
  y += snapHeight + 10;

  // Section helper
  const addSection = (title: string, content: string) => {
    checkPage(30);
    doc.setTextColor(46, 139, 139);
    doc.setFontSize(13);
    doc.setFont("helvetica", "bold");
    doc.text(title, margin, y);
    y += 7;

    doc.setTextColor(51, 51, 51);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    const lines = doc.splitTextToSize(content.replace(/\\n/g, "\n"), contentWidth);
    
    for (let i = 0; i < lines.length; i++) {
      checkPage(6);
      doc.text(lines[i], margin, y);
      y += 5;
    }
    y += 8;
  };

  addSection("Market Opportunity", plan.marketOpportunity);
  addSection("Your Current Lead Situation", plan.currentLeadAnalysis);
  addSection("Revenue Projections", plan.revenueProjection);
  addSection("The Growth System", plan.threePhaseOutline);
  addSection("Your Competitive Edge", plan.competitiveEdge);

  // CTA box
  checkPage(40);
  doc.setFillColor(27, 42, 74);
  doc.roundedRect(margin, y, contentWidth, 35, 2, 2, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("Ready to put this plan into action?", margin + 5, y + 10);
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(200, 200, 200);
  const ctaLines = doc.splitTextToSize(
    "Book a free 15-minute strategy call and we will walk you through the exact system and numbers for your area. No obligation.",
    contentWidth - 10
  );
  doc.text(ctaLines, margin + 5, y + 18);

  // Footer on every page
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setTextColor(150, 150, 150);
    doc.setFontSize(8);
    doc.text(
      `Prepared for ${form.businessName} by Mavly Solutions  |  Page ${i} of ${totalPages}`,
      pageWidth / 2,
      275,
      { align: "center" }
    );
  }

  const pdfBuffer = Buffer.from(doc.output("arraybuffer"));

  return new NextResponse(pdfBuffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${form.businessName.replace(/[^a-zA-Z0-9]/g, "_")}_Growth_Plan.pdf"`,
    },
  });
}
