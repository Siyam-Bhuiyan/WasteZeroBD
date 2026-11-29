import { Bell, CheckCircle2, Clock, CreditCard, House, MapPin, Send, Truck } from "lucide-react";
import { PageHeader } from "@/components/app/PageHeader";
import ResidentialServiceForm from "@/app/user/residential/ResidentialServiceForm";

const steps = [
  { icon: Send, title: "Send a request", text: "Your location and a photo of the waste." },
  { icon: Truck, title: "We assign a cleaner", text: "An admin matches you with a cleaner nearby." },
  { icon: Bell, title: "You get notified", text: "Tap the bell to confirm and pay Tk 500." },
  { icon: CheckCircle2, title: "Pickup done", text: "The cleaner collects it from your door." },
];

const hours = [
  { day: "Monday - Friday", time: "8:00 AM - 6:00 PM" },
  { day: "Saturday", time: "9:00 AM - 4:00 PM" },
  { day: "Sunday", time: "Closed" },
];

export default function ResidentialPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Doorstep pickup"
        icon={House}
        title="Residential Waste Collection"
        description="Professional and eco-conscious waste collection for your home. We confirm your booking within 24 hours."
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_23.75rem]">
        <section className="surface p-6 sm:p-8">
          <ResidentialServiceForm />
        </section>

        <aside className="space-y-6">
          <div className="relative isolate overflow-hidden rounded-4xl bg-gradient-to-br from-lime-200 via-lime-100 to-lime-50 p-6 text-ink">
            <div className="absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-lime-300/20 blur-3xl" />
            <h2 className="font-display text-lg font-semibold">How it works</h2>
            <ol className="mt-5 space-y-4">
              {steps.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="relative flex gap-3">
                  {i < steps.length - 1 && <span className="absolute left-[1.1875rem] top-10 h-[calc(100%-1.25rem)] w-px bg-lime-700/20" />}
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-lime-600 text-white ring-1 ring-lime-700/20">
                    <Icon className="h-[1.125rem] w-[1.125rem]" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="text-xs leading-relaxed text-ink-500">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 flex items-center gap-2 rounded-2xl bg-white/70 p-3 text-xs text-ink-600">
              <CreditCard className="h-4 w-4 shrink-0 text-lime-700" />
              Payments are in demo mode: no money is charged.
            </p>
          </div>

          <div className="surface p-6">
            <h3 className="flex items-center gap-2 font-display text-base font-semibold">
              <Clock className="h-[1.125rem] w-[1.125rem] text-ink-700" /> Service Hours
            </h3>
            <dl className="mt-4 space-y-2.5 text-sm">
              {hours.map(({ day, time }) => (
                <div key={day} className="flex items-center justify-between">
                  <dt className="text-ink-500">{day}</dt>
                  <dd className={time === "Closed" ? "font-semibold text-rose-500" : "font-semibold"}>{time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="surface p-6">
            <h3 className="flex items-center gap-2 font-display text-base font-semibold">
              <MapPin className="h-[1.125rem] w-[1.125rem] text-ink-700" /> Coverage Areas
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Dhanmondi", "Mohammadpur"].map((area) => (
                <span key={area} className="chip bg-lime-50 px-3 py-1.5 text-ink-700">
                  <CheckCircle2 className="h-3.5 w-3.5" /> {area}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ink-500">
              We currently serve limited areas only. More neighbourhoods are coming soon.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
