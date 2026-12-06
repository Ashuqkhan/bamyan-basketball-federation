import PageHeader from "@/components/PageHeader";

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" subtitle="Questions, registration or sponsorship? Reach out to us." />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="max-w-md space-y-3 text-night/80">
          <p><strong className="text-lake">Location:</strong> Bamyan, Afghanistan</p>
          <p><strong className="text-lake">Email:</strong> info@example.com (placeholder)</p>
          <p><strong className="text-lake">Phone:</strong> +93 000 000 000 (placeholder)</p>
        </div>
        <p className="mt-8 text-sm text-night/60">A contact form will be added once the database is connected.</p>
      </div>
    </>
  );
}