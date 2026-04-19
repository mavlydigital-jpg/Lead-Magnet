"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function ResultContent() {
  const params = useSearchParams();
  const [plan, setPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const id = params.get("id");
    if (id) {
      fetch(`/api/generate?id=${id}`)
        .then((r) => r.json())
        .then((data) => {
          setPlan(data.plan);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [params]);

  const handleDownload = async () => {
    setDownloading(true);
    const id = params.get("id");
    try {
      const res = await fetch(`/api/download?id=${id}`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "growth-plan.pdf";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert("Download failed. Please try again.");
    }
    setDownloading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-teal-50">
        <div className="text-center">
          <svg className="animate-spin h-10 w-10 mx-auto mb-4 text-teal" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-gray-600">Loading your growth plan...</p>
        </div>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-teal-50">
        <p className="text-gray-600">Plan not found. Please try generating again.</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-teal-50">
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-4xl px-6 py-4 flex items-center justify-between">
          <span className="text-xl font-bold text-navy">Mavly Solutions</span>
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="px-5 py-2 bg-teal text-white text-sm font-semibold rounded-lg hover:bg-teal/90 transition-all disabled:opacity-50"
          >
            {downloading ? "Downloading..." : "Download PDF"}
          </button>
        </div>
      </nav>

      <div className="mx-auto max-w-3xl px-6 py-10">
        {/* Success banner */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-5 mb-8 flex items-start gap-3">
          <span className="text-green-600 text-xl mt-0.5">&#10003;</span>
          <div>
            <p className="font-semibold text-green-800">Your growth plan is ready!</p>
            <p className="text-sm text-green-700 mt-1">
              We also sent a copy to your email. Download the PDF to keep it handy.
            </p>
          </div>
        </div>

        {/* Plan content */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-navy p-8">
            <h1 className="text-2xl font-bold text-white">{plan.headline}</h1>
            <p className="text-teal mt-2 text-sm">Prepared by Mavly Solutions</p>
          </div>

          <div className="p-8 space-y-8">
            {/* Snapshot */}
            <div className="bg-light-bg rounded-xl p-6 border-l-4 border-teal">
              <p className="text-gray-700 leading-relaxed">{plan.snapshot}</p>
            </div>

            {/* Market Opportunity */}
            <section>
              <h2 className="text-xl font-semibold text-navy mb-3">
                Market Opportunity
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {plan.marketOpportunity}
              </p>
            </section>

            {/* Current Lead Analysis */}
            <section>
              <h2 className="text-xl font-semibold text-navy mb-3">
                Your Current Lead Situation
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {plan.currentLeadAnalysis}
              </p>
            </section>

            {/* Revenue Projection */}
            <section className="bg-slate-50 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-navy mb-3">
                Revenue Projections
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {plan.revenueProjection}
              </p>
            </section>

            {/* Three Phase Outline */}
            <section>
              <h2 className="text-xl font-semibold text-navy mb-3">
                The Growth System
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {plan.threePhaseOutline}
              </p>
            </section>

            {/* Competitive Edge */}
            <section>
              <h2 className="text-xl font-semibold text-navy mb-3">
                Your Competitive Edge
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {plan.competitiveEdge}
              </p>
            </section>

            {/* CTA */}
            <section className="bg-navy rounded-xl p-8 text-center">
              <h2 className="text-xl font-bold text-white mb-3">
                Ready to put this plan into action?
              </h2>
              <p className="text-gray-300 mb-6 max-w-lg mx-auto leading-relaxed">
                {plan.nextStep}
              </p>
              <a
                href="https://calendly.com/mavly"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-teal text-white font-semibold px-8 py-4 rounded-lg hover:bg-teal/90 transition-all text-lg"
              >
                Book Your Free 15-Minute Strategy Call
              </a>
              <p className="text-gray-500 text-xs mt-4">
                No obligation. No pitch. Just your numbers and a system that works.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-teal-50">
        <p className="text-gray-600">Loading...</p>
      </div>
    }>
      <ResultContent />
    </Suspense>
  );
}
