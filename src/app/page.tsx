import { LeadForm } from "@/components/lead-form";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[700px] h-[700px] rounded-full bg-accent/[0.03] blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-lg px-6 pt-20 pb-16 sm:pt-28">
        <header className="mb-14">
          <h1 className="text-[2rem] font-bold tracking-[-0.03em] text-text-primary">
            Lead Qualifier
          </h1>
          <div className="mt-4 h-px w-10 bg-accent/40" />
        </header>
        <LeadForm />
      </div>
    </main>
  );
}
