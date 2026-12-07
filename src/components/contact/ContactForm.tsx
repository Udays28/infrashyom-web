"use client";

import { useActionState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { submitEnquiry } from "@/lib/submitEnquiry";
import { budgets, enquiryTypes, type EnquiryState } from "@/lib/enquiry";
import { cn } from "@/lib/cn";

const initial: EnquiryState = { status: "idle" };

export function ContactForm({ services, products }: { services: { slug: string; title: string }[]; products: { slug: string; name: string }[] }) {
  const params = useSearchParams();
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const statusRef = useRef<HTMLDivElement>(null);

  const typeParam = params.get("type");
  const type = typeParam && typeParam in enquiryTypes ? typeParam : "project";
  const svc = services.find((s) => s.slug === params.get("service"))?.title;
  const prod = products.find((p) => p.slug === params.get("product"))?.name;
  const defaultService = state.values?.service ?? (prod ? `${prod} (product)` : svc ?? "");

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[2rem] border-[1.5px] border-ink bg-lime p-10 text-center shadow-[7px_7px_0_0_#0a0a0a] outline-none sm:p-14">
        <CheckCircle2 className="mx-auto size-12 text-ink" aria-hidden />
        <h2 className="mt-6 font-display text-3xl font-extrabold tracking-[-0.04em]">Got it. Uday will reply soon.</h2>
        <p className="mx-auto mt-3 max-w-md text-ink/70">{state.message}</p>
        <Link href="/work" className="mt-8 inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
          Explore our work meanwhile <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>
    );
  }

  const v = (k: string, d = "") => state.values?.[k] ?? d;
  const err = state.errors ?? {};

  return (
    <form action={action} noValidate className="relative rounded-[2rem] border-[1.5px] border-ink bg-white p-6 shadow-[7px_7px_0_0_#0a0a0a] sm:p-10" aria-describedby="form-status">
      {/* honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset className="mb-8">
        <legend className="text-[15px] font-bold">I&apos;d like to…</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {Object.entries(enquiryTypes).map(([k, label]) => (
            <label key={k} className="cursor-pointer">
              <input type="radio" name="type" value={k} defaultChecked={v("type", type) === k} className="peer sr-only" />
              <span className="inline-block rounded-full border-[1.5px] border-ink px-4 py-2 text-[14px] font-semibold transition-all hover:bg-lime peer-checked:bg-ink peer-checked:text-lime peer-focus-visible:ring-2 peer-focus-visible:ring-lime-600">
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" required autoComplete="name" defaultValue={v("name")} error={err.name} />
        <Field label="Company name" name="company" autoComplete="organization" defaultValue={v("company")} error={err.company} />
        <Field label="Email" name="email" type="email" required autoComplete="email" defaultValue={v("email")} error={err.email} />
        <Field label="Phone number" name="phone" type="tel" autoComplete="tel" defaultValue={v("phone")} error={err.phone} placeholder="+91" />

        <div>
          <Label htmlFor="service" required>Service interested in</Label>
          <select
            id="service"
            name="service"
            required
            defaultValue={defaultService}
            aria-invalid={!!err.service}
            aria-describedby={err.service ? "service-error" : undefined}
            className={inputCls(!!err.service)}
          >
            <option value="" disabled>Select…</option>
            <optgroup label="Services">
              {services.map((s) => (
                <option key={s.slug} value={s.title}>{s.title}</option>
              ))}
            </optgroup>
            <optgroup label="Products">
              {products.map((p) => (
                <option key={p.slug} value={`${p.name} (product)`}>{p.name}</option>
              ))}
            </optgroup>
            <option value="Something else">Something else</option>
          </select>
          {err.service && <ErrorText id="service-error">{err.service}</ErrorText>}
        </div>

        <div>
          <Label htmlFor="budget">Project budget <span className="text-ink/40">(optional)</span></Label>
          <select id="budget" name="budget" defaultValue={v("budget")} className={inputCls(false)}>
            <option value="">Prefer not to say</option>
            {budgets.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="details" required>Project details</Label>
          <textarea
            id="details"
            name="details"
            rows={6}
            required
            minLength={20}
            maxLength={5000}
            defaultValue={v("details")}
            placeholder="What are you trying to achieve? What's not working today? Any timelines?"
            aria-invalid={!!err.details}
            aria-describedby={err.details ? "details-error" : undefined}
            className={cn(inputCls(!!err.details), "resize-y")}
          />
          {err.details && <ErrorText id="details-error">{err.details}</ErrorText>}
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-[14px] text-ink/65">
            <input type="checkbox" name="consent" required className="mt-1 size-4 accent-ink" aria-invalid={!!err.consent} aria-describedby={err.consent ? "consent-error" : undefined} />
            <span>
              I agree to Infrashyom contacting me about this enquiry, as described in the{" "}
              <Link href="/privacy" className="underline underline-offset-2">privacy policy</Link>.
            </span>
          </label>
          {err.consent && <ErrorText id="consent-error">{err.consent}</ErrorText>}
        </div>
      </div>

      <div ref={statusRef} tabIndex={-1} id="form-status" aria-live="polite" className="outline-none">
        {state.status === "error" && state.message && (
          <p className="mt-6 flex items-start gap-2 rounded-xl bg-red-50 p-4 text-[14px] text-red-800">
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden /> {state.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-ink bg-lime px-7 py-4 text-[15px] font-bold text-ink shadow-[4px_4px_0_0_#0a0a0a] transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto"
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden /> Sending, this takes a few seconds…
          </>
        ) : (
          <>
            Send it to Uday <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}

const inputCls = (invalid: boolean) =>
  cn(
    "mt-2 block w-full rounded-xl border-[1.5px] bg-paper px-4 py-3 text-[15px] text-ink placeholder:text-ink/35 transition-colors focus:bg-white focus:outline-none focus:ring-2",
    invalid ? "border-red-400 focus:ring-red-300" : "border-ink/15 focus:border-ink focus:ring-lime",
  );

function Label({ htmlFor, required, children }: { htmlFor: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="text-[14px] font-semibold text-ink/85">
      {children}
      {required && <span className="text-red-600" aria-hidden> *</span>}
    </label>
  );
}

function ErrorText({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-[13px] text-red-700">
      {children}
    </p>
  );
}

function Field({
  label,
  name,
  error,
  required,
  ...rest
}: { label: string; name: string; error?: string; required?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <Label htmlFor={name} required={required}>{label}</Label>
      <input
        id={name}
        name={name}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputCls(!!error)}
        {...rest}
      />
      {error && <ErrorText id={`${name}-error`}>{error}</ErrorText>}
    </div>
  );
}
