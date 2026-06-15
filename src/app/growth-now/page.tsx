import Art3D from "@/components/ui/Art3D";
import AssessmentForm from "@/components/forms/AssessmentForm";

export const metadata = { title: "Growth Now Assessment — Solucent" };

export default function GrowthNowPage() {
  return (
    <div className="min-h-screen bg-cream px-6 pb-28 pt-32">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <Art3D variant="growth" className="mx-auto mb-6 h-28 w-28" />
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-premium">Growth Now</p>
        <h1 className="mt-3 font-display text-4xl md:text-5xl">Solucent Client Assessment</h1>
        <p className="mt-4 text-muted">25 pertanyaan singkat untuk mengukur kesiapan finansial, pajak, audit, dan pertumbuhan bisnis Anda.</p>
      </div>
      <AssessmentForm />
    </div>
  );
}
