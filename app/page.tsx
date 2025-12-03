import Link from "next/link";
import { CreateSplitForm } from "@/components/create-split-form";

const steps = [
  {
    title: "Upload the receipt",
    description: "Snap or drag in the receipt—SmartSplit turns it into an editable table.",
  },
  {
    title: "Invite your friends",
    description: "Add everyone’s phone numbers and SmartSplit texts them their own link.",
  },
  {
    title: "Pick items, wrap it up",
    description:
      "Each person marks what they’re sharing and SmartSplit calculates totals plus Venmo prompts.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 py-16 text-zinc-900">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-6">
        <section className="flex flex-col gap-6 text-center sm:text-left">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            SmartSplit · AI bill splitting
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-zinc-900 sm:text-5xl">
            Snap a receipt and SmartSplit figures out who owes what.
          </h1>
          <p className="text-lg text-zinc-600 sm:max-w-2xl">
            Ditch spreadsheets and back-and-forth chats. SmartSplit combines vision, AI parsing, and SMS reminders so you can settle up in minutes.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="#create"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-3 text-base font-medium text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
            >
              Create a split
            </Link>
            <Link
              href="/split/demo"
              className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-8 py-3 text-base font-medium text-zinc-800 transition hover:border-zinc-400 hover:text-zinc-900"
            >
              View demo
            </Link>
          </div>
        </section>

        <section className="grid gap-6 sm:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.title}
              className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-zinc-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-600">{step.description}</p>
            </div>
          ))}
        </section>

        <section
          id="create"
          className="rounded-3xl border border-blue-100 bg-white/80 p-8 shadow-lg"
        >
          <h2 className="text-2xl font-semibold text-zinc-900">
            Start a new split
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            Upload the receipt, add participants, and SmartSplit handles parsing plus SMS invites.
          </p>
          <div className="mt-8">
            <CreateSplitForm />
          </div>
        </section>
      </main>
    </div>
  );
}
