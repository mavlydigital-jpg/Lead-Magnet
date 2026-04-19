"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const REMODEL_TYPES = [
  "Kitchen remodeling",
  "Bathroom remodeling",
  "Kitchen & bath",
  "Full home remodeling",
  "Other",
];

const LEAD_SOURCES = [
  "Mostly referrals / word of mouth",
  "HomeAdvisor / Angi",
  "Google Ads",
  "Social media ads",
  "We don't really do marketing",
  "Mix of everything",
];

const REVENUE_RANGES = [
  "Under $300K/year",
  "$300K - $500K/year",
  "$500K - $1M/year",
  "$1M - $2M/year",
  "$2M+/year",
];

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    businessName: "",
    ownerName: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    remodelType: "",
    avgProjectValue: "",
    revenue: "",
    leadSource: "",
    biggestChallenge: "",
  });

  const update = (field: string, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const canGoNext =
    step === 1
      ? form.businessName && form.ownerName && form.city && form.state
      : step === 2
      ? form.remodelType && form.revenue && form.leadSource
      : form.email;

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.id) {
        router.push(`/result?id=${data.id}`);
      }
    } catch (err) {
      alert("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-teal-50">
      {/* Header */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-4xl px-6 py-4 flex items-center justify-between">
          <span className="text-xl font-bold text-navy">Mavly Solutions</span>
          <span className="text-sm text-gray-500">Kitchen & Bath Growth Experts</span>
        </div>
      </nav>

      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-navy leading-tight mb-4">
            Your Free Personalized
            <br />
            <span className="text-teal">Remodeling Growth Plan</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Answer a few questions about your business and we'll generate a
            custom growth plan showing exactly how to fill your calendar with
            qualified projects every month. Takes about 60 seconds.
          </p>
        </div>

        {/* Progress bar */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                  step >= s
                    ? "bg-teal text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {s}
              </div>
              {s < 3 && (
                <div
                  className={`w-16 h-1 rounded ${
                    step > s ? "bg-teal" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Form card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 md:p-10 max-w-2xl mx-auto">
          {/* Step 1: Business Info */}
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-xl font-semibold text-navy mb-1">
                Tell us about your business
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                This helps us customize the plan to your specific market.
              </p>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Business name
                </label>
                <input
                  type="text"
                  value={form.businessName}
                  onChange={(e) => update("businessName", e.target.value)}
                  placeholder="e.g. Premier Kitchen & Bath"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-teal outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Your name
                </label>
                <input
                  type="text"
                  value={form.ownerName}
                  onChange={(e) => update("ownerName", e.target.value)}
                  placeholder="e.g. Mike Johnson"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-teal outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => update("city", e.target.value)}
                    placeholder="e.g. Austin"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-teal outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    value={form.state}
                    onChange={(e) => update("state", e.target.value)}
                    placeholder="e.g. TX"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-teal outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Business Details */}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-xl font-semibold text-navy mb-1">
                A few details about your work
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                Helps us build accurate revenue projections for your plan.
              </p>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What type of remodeling do you focus on?
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {REMODEL_TYPES.map((t) => (
                    <button
                      key={t}
                      onClick={() => update("remodelType", t)}
                      className={`text-left px-4 py-3 rounded-lg border transition-all ${
                        form.remodelType === t
                          ? "border-teal bg-teal/5 text-teal font-medium"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Average project value
                </label>
                <input
                  type="text"
                  value={form.avgProjectValue}
                  onChange={(e) => update("avgProjectValue", e.target.value)}
                  placeholder="e.g. $25,000"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-teal outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Approximate annual revenue
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {REVENUE_RANGES.map((r) => (
                    <button
                      key={r}
                      onClick={() => update("revenue", r)}
                      className={`text-left px-4 py-3 rounded-lg border transition-all ${
                        form.revenue === r
                          ? "border-teal bg-teal/5 text-teal font-medium"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  How do you get most of your leads right now?
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {LEAD_SOURCES.map((s) => (
                    <button
                      key={s}
                      onClick={() => update("leadSource", s)}
                      className={`text-left px-4 py-3 rounded-lg border transition-all ${
                        form.leadSource === s
                          ? "border-teal bg-teal/5 text-teal font-medium"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Contact + Challenge */}
          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-xl font-semibold text-navy mb-1">
                Where should we send your plan?
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                You'll get it instantly on the next page, plus a copy in your inbox.
              </p>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email address
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="mike@premierkandb.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-teal outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone number{" "}
                  <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="(512) 555-1234"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-teal outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  What's the biggest challenge in your business right now?{" "}
                  <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <textarea
                  value={form.biggestChallenge}
                  onChange={(e) => update("biggestChallenge", e.target.value)}
                  placeholder="e.g. We do great work but leads are inconsistent, some months are packed and others are dead..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-teal outline-none resize-none"
                />
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            {step > 1 ? (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                disabled={!canGoNext}
                className="px-8 py-3 bg-teal text-white font-semibold rounded-lg hover:bg-teal/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Continue
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!canGoNext || loading}
                className="px-8 py-3 bg-navy text-white font-semibold rounded-lg hover:bg-navy/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Generating your plan...
                  </>
                ) : (
                  "Generate My Growth Plan"
                )}
              </button>
            )}
          </div>
        </div>

        {/* Trust signals */}
        <div className="flex items-center justify-center gap-8 mt-10 text-sm text-gray-400">
          <span>No credit card required</span>
          <span>|</span>
          <span>Takes 60 seconds</span>
          <span>|</span>
          <span>100% free</span>
        </div>
      </div>
    </main>
  );
}
