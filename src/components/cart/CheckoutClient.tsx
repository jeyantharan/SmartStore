"use client";

import { ArrowRight, Banknote, Building2, Check, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { type FormEvent, useId, useState } from "react";
import { cities, siteConfig } from "@/config/site";
import { formatLKR } from "@/lib/format";
import { deliveryFee } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { buildOrderMessage, generateOrderId, getWhatsAppUrl } from "@/lib/whatsapp";
import { cartSubtotal, useCart, useCartHydrated } from "@/store/cart";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";

type Fields = { name: string; phone: string; email: string; address: string; city: string; notes: string; payment: string };
type Errors = Partial<Record<keyof Fields, string>>;

const PAYMENTS = [
  { key: "Cash on Delivery", label: "Cash on delivery", hint: "Pay when your order arrives", Icon: Banknote },
  { key: "Bank Transfer", label: "Bank transfer", hint: "We'll send bank details on WhatsApp", Icon: Building2 },
];

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name";
  const phone = f.phone.replace(/[\s-]/g, "");
  if (!/^(?:\+94|94|0)?7\d{8}$/.test(phone)) e.phone = "Enter a valid Sri Lankan mobile number (e.g. 077 123 4567)";
  if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email or leave it empty";
  if (f.address.trim().length < 6) e.address = "Please enter your delivery address";
  if (!f.city) e.city = "Select your city";
  return e;
}

function Field({
  label,
  error,
  children,
  id,
  optional,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  id: string;
  optional?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-bone-muted">
        {label} {optional && <span className="font-normal normal-case tracking-normal">(optional)</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-err`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-1.5 text-xs font-semibold text-blood-glow" role="alert">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputCls = (err?: string) =>
  cn(
    "h-12 w-full rounded-xl border bg-ink-800 px-4 text-sm transition-colors placeholder:text-ink-600 focus:outline-none",
    err ? "border-blood" : "border-white/10 focus:border-blood",
  );

export function CheckoutClient() {
  const uid = useId();
  const hydrated = useCartHydrated();
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const [f, setF] = useState<Fields>({ name: "", phone: "", email: "", address: "", city: "Jaffna", notes: "", payment: PAYMENTS[0].key });
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState<{ orderId: string; url: string } | null>(null);

  const subtotal = cartSubtotal(items);
  const delivery = deliveryFee(subtotal, f.city);
  const total = subtotal + delivery;
  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF((prev) => ({ ...prev, [k]: e.target.value }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`${uid}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    const orderId = generateOrderId();
    const message = buildOrderMessage({
      orderId,
      lines: items.map((i) => ({ name: i.name, size: i.size, color: i.color, qty: i.qty, price: i.price })),
      subtotal,
      delivery,
      customer: { ...f, email: f.email || undefined, notes: f.notes || undefined },
    });
    const url = getWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
    setDone({ orderId, url });
    clear();
    window.scrollTo({ top: 0 });
  };

  if (done) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto flex max-w-xl flex-col items-center gap-6 rounded-[2rem] border border-white/10 bg-ink-800 px-8 py-16 text-center">
        <div className="relative grid h-28 w-28 place-items-center">
          <motion.span className="absolute inset-0 rounded-full bg-blood" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 14 }} />
          <motion.span className="absolute inset-0 rounded-full border-2 border-blood" initial={{ scale: 1, opacity: 1 }} animate={{ scale: 1.8, opacity: 0 }} transition={{ duration: 1.2, delay: 0.3, repeat: 2 }} />
          <svg viewBox="0 0 52 52" className="relative h-14 w-14 text-white" aria-hidden>
            <motion.path d="M14 27l8 8 16-17" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.35 }} />
          </svg>
        </div>
        <h2 className="font-display text-5xl uppercase">Order sent!</h2>
        <p className="text-bone-muted">
          Your order <b className="text-white">{done.orderId}</b> is ready in WhatsApp. Tap <b className="text-white">Send</b> there and our team will confirm it shortly.
        </p>
        <a href={done.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold uppercase tracking-widest text-ink transition-transform hover:scale-105">
          <WhatsAppIcon className="h-5 w-5" /> WhatsApp didn&apos;t open? Tap here
        </a>
        <ButtonLink href="/shop" variant="outline">
          Continue shopping
        </ButtonLink>
      </motion.div>
    );
  }

  if (!hydrated) return <div className="h-96 animate-pulse rounded-3xl bg-ink-800" aria-label="Loading checkout" />;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 py-20 text-center">
        <p className="font-display text-4xl uppercase">Your bag is empty</p>
        <ButtonLink href="/shop">Browse products</ButtonLink>
      </div>
    );
  }

  const id = (k: keyof Fields) => `${uid}-${k}`;

  return (
    <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-[1fr_400px]">
      <div className="space-y-10">
        <section className="space-y-5">
          <h2 className="flex items-center gap-3 font-display text-3xl uppercase">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-blood font-sans text-sm font-bold">1</span> Your details
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" id={id("name")} error={errors.name}>
              <input id={id("name")} autoComplete="name" value={f.name} onChange={set("name")} className={inputCls(errors.name)} placeholder="Your name" aria-invalid={!!errors.name} />
            </Field>
            <Field label="Mobile number" id={id("phone")} error={errors.phone}>
              <input id={id("phone")} type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} className={inputCls(errors.phone)} placeholder="077 123 4567" aria-invalid={!!errors.phone} />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Email" id={id("email")} error={errors.email} optional>
                <input id={id("email")} type="email" autoComplete="email" value={f.email} onChange={set("email")} className={inputCls(errors.email)} placeholder="you@example.com" aria-invalid={!!errors.email} />
              </Field>
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="flex items-center gap-3 font-display text-3xl uppercase">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-blood font-sans text-sm font-bold">2</span> Delivery
          </h2>
          <div className="grid gap-5 sm:grid-cols-[1fr_220px]">
            <Field label="Address" id={id("address")} error={errors.address}>
              <input id={id("address")} autoComplete="street-address" value={f.address} onChange={set("address")} className={inputCls(errors.address)} placeholder="House no, street, area" aria-invalid={!!errors.address} />
            </Field>
            <Field label="City" id={id("city")} error={errors.city}>
              <select id={id("city")} value={f.city} onChange={set("city")} className={inputCls(errors.city)}>
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>
            <div className="sm:col-span-2">
              <Field label="Delivery notes" id={id("notes")} optional>
                <textarea id={id("notes")} value={f.notes} onChange={set("notes")} rows={3} className={cn(inputCls(), "h-auto py-3")} placeholder="Landmark, preferred delivery time…" />
              </Field>
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="flex items-center gap-3 font-display text-3xl uppercase">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-blood font-sans text-sm font-bold">3</span> Payment
          </h2>
          <div role="radiogroup" aria-label="Payment method" className="grid gap-3 sm:grid-cols-2">
            {PAYMENTS.map(({ key, label, hint, Icon }) => {
              const on = f.payment === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setF((p) => ({ ...p, payment: key }))}
                  className={cn("relative flex items-center gap-4 rounded-2xl border p-5 text-left transition-colors", on ? "border-blood bg-blood/10" : "border-white/10 bg-ink-800 hover:border-white/30")}
                >
                  <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-xl", on ? "bg-blood text-white" : "bg-ink-700 text-bone-muted")}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-bold">{label}</span>
                    <span className="text-xs text-bone-muted">{hint}</span>
                  </span>
                  <AnimatePresence>
                    {on && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute right-4 top-4 grid h-5 w-5 place-items-center rounded-full bg-blood">
                        <Check className="h-3 w-3" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="space-y-5 rounded-[2rem] border border-white/10 bg-ink-800 p-7">
          <h2 className="font-display text-3xl uppercase">Order summary</h2>
          <ul className="max-h-72 space-y-4 overflow-y-auto pr-1" data-lenis-prevent>
            {items.map((i) => (
              <li key={i.key} className="flex items-center gap-3">
                <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-ink-700">
                  <Image src={i.image} alt="" fill sizes="56px" className="object-cover" />
                  <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-blood px-1 text-[10px] font-bold">{i.qty}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{i.name}</span>
                  <span className="text-xs text-bone-muted">{[i.size !== "One Size" ? i.size : null, i.color].filter(Boolean).join(" · ")}</span>
                </span>
                <span className="text-sm font-semibold">{formatLKR(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="space-y-3 border-t border-white/10 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-bone-muted">Subtotal</dt>
              <dd>{formatLKR(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-bone-muted">Delivery ({f.city === siteConfig.delivery.localCity ? "Jaffna" : "island-wide"})</dt>
              <dd>{delivery === 0 ? <span className="font-bold text-volt">FREE</span> : formatLKR(delivery)}</dd>
            </div>
          </dl>
          <div className="flex items-baseline justify-between border-t border-white/10 pt-4">
            <span className="font-bold">Total</span>
            <motion.span key={total} initial={{ scale: 1.15 }} animate={{ scale: 1 }} className="text-2xl font-bold">
              {formatLKR(total)}
            </motion.span>
          </div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-blood text-sm font-bold uppercase tracking-widest text-white shadow-[0_10px_40px_-10px_rgba(225,6,0,.8)] transition-colors hover:bg-blood-dark"
          >
            <WhatsAppIcon className="h-5 w-5" /> Place order on WhatsApp <ArrowRight className="h-4 w-4" />
          </motion.button>
          <p className="flex items-start gap-2 text-xs text-bone-muted">
            <ShieldCheck className="h-4 w-4 shrink-0 text-blood" />
            WhatsApp opens with your order filled in. Tap send, and we&apos;ll confirm availability and delivery time. No payment is taken on this site.
          </p>
        </div>
      </aside>
    </form>
  );
}
