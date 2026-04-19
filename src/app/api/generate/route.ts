import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { Resend } from "resend";
import { buildPrompt } from "@/lib/prompt";
import { plans } from "@/lib/store";
import { randomUUID } from "crypto";

// GET - retrieve a stored plan
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id || !plans.has(id)) {
    return NextResponse.json({ error: "Plan not found" }, { status: 404 });
  }
  const { plan } = plans.get(id)!;
  return NextResponse.json({ plan });
}

// POST - generate a new plan
export async function POST(req: NextRequest) {
  try {
    const form = await req.json();

    // Generate plan with Gemini Flash (free tier)
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 2048,
        responseMimeType: "application/json",
      },
    });

    const result = await model.generateContent(buildPrompt(form));
    const response = result.response;
    const text = response.text();

    let plan;
    try {
      plan = JSON.parse(text);
    } catch {
      // Try to extract JSON from the response
      const match = text.match(/\{[\s\S]*\}/);
      if (match) plan = JSON.parse(match[0]);
      else throw new Error("Could not parse plan JSON");
    }

    // Store with unique ID
    const id = randomUUID().slice(0, 8);
    plans.set(id, { form, plan });

    // Send email (non-blocking)
    if (process.env.RESEND_API_KEY && form.email) {
      const resend = new Resend(process.env.RESEND_API_KEY);

      // Email the plan to the prospect
      resend.emails.send({
        from: process.env.FROM_EMAIL || "onboarding@resend.dev",
        to: form.email,
        subject: "Your Growth Plan for " + form.businessName + " is Ready",
        html: buildEmailHtml(form, plan),
      }).catch((err: any) => console.error("Email error:", err));

      // Notify David about the new lead
      if (process.env.NOTIFY_EMAIL) {
        resend.emails.send({
          from: process.env.FROM_EMAIL || "onboarding@resend.dev",
          to: process.env.NOTIFY_EMAIL,
          subject: "New Lead: " + form.businessName + " - " + form.city + ", " + form.state,
          html: buildNotifyHtml(form),
        }).catch((err: any) => console.error("Notify error:", err));
      }
    }

    return NextResponse.json({ id, plan });
  } catch (error: any) {
    console.error("Generate error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate plan" },
      { status: 500 }
    );
  }
}

function buildNotifyHtml(form: any) {
  return "<h2>New growth plan lead</h2>" +
    "<p><strong>Business:</strong> " + form.businessName + "</p>" +
    "<p><strong>Owner:</strong> " + form.ownerName + "</p>" +
    "<p><strong>Location:</strong> " + form.city + ", " + form.state + "</p>" +
    "<p><strong>Email:</strong> " + form.email + "</p>" +
    "<p><strong>Phone:</strong> " + (form.phone || "Not provided") + "</p>" +
    "<p><strong>Type:</strong> " + form.remodelType + "</p>" +
    "<p><strong>Revenue:</strong> " + form.revenue + "</p>" +
    "<p><strong>Current leads:</strong> " + form.leadSource + "</p>" +
    "<p><strong>Challenge:</strong> " + (form.biggestChallenge || "Not specified") + "</p>";
}

function buildEmailHtml(form: any, plan: any) {
  return '<!DOCTYPE html><html><head><meta charset="utf-8"></head>' +
    '<body style="margin:0;padding:0;background:#f0f5f5;font-family:Arial,sans-serif;">' +
    '<div style="max-width:600px;margin:0 auto;padding:20px;">' +
    '<div style="background:#1B2A4A;padding:30px;border-radius:12px 12px 0 0;text-align:center;">' +
    '<h1 style="color:#fff;margin:0;font-size:24px;">Mavly Solutions</h1>' +
    '<p style="color:#2E8B8B;margin:8px 0 0;font-size:14px;">Kitchen & Bath Growth Experts</p></div>' +
    '<div style="background:#fff;padding:30px;border-radius:0 0 12px 12px;">' +
    '<h2 style="color:#1B2A4A;margin:0 0 16px;">' + plan.headline + '</h2>' +
    '<p style="color:#666;line-height:1.6;">' + plan.snapshot + '</p>' +
    '<h3 style="color:#2E8B8B;margin:24px 0 8px;">Market Opportunity</h3>' +
    '<p style="color:#333;line-height:1.6;">' + plan.marketOpportunity + '</p>' +
    '<h3 style="color:#2E8B8B;margin:24px 0 8px;">Your Current Lead Situation</h3>' +
    '<p style="color:#333;line-height:1.6;">' + plan.currentLeadAnalysis + '</p>' +
    '<h3 style="color:#2E8B8B;margin:24px 0 8px;">Revenue Projections</h3>' +
    '<p style="color:#333;line-height:1.6;">' + plan.revenueProjection + '</p>' +
    '<h3 style="color:#2E8B8B;margin:24px 0 8px;">The Growth System</h3>' +
    '<p style="color:#333;line-height:1.6;">' + plan.threePhaseOutline + '</p>' +
    '<h3 style="color:#2E8B8B;margin:24px 0 8px;">Your Competitive Edge</h3>' +
    '<p style="color:#333;line-height:1.6;">' + plan.competitiveEdge + '</p>' +
    '<div style="background:#f0f5f5;padding:20px;border-radius:8px;margin:24px 0;border-left:4px solid #2E8B8B;">' +
    '<h3 style="color:#1B2A4A;margin:0 0 8px;">Ready to put this plan into action?</h3>' +
    '<p style="color:#333;line-height:1.6;margin:0 0 16px;">' + plan.nextStep + '</p>' +
    '<a href="https://calendly.com/mavly" style="display:inline-block;background:#2E8B8B;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">Book Your Free Strategy Call</a></div>' +
    '<p style="color:#999;font-size:12px;margin-top:24px;text-align:center;">' +
    'Prepared for ' + form.businessName + ' by Mavly Solutions.</p>' +
    '</div></div></body></html>';
}
