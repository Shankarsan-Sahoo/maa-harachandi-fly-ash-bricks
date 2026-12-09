"use client";
import { useEffect, useState } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { clean, enquirySchema, nameInput, normalisePhone, phoneInput, quantityInput, type EnquiryInput } from "@/lib/validations/enquiry";
import { site, telHref, whatsappHref } from "@/config/site";

type Status = "idle" | "loading" | "success" | "error";

const base =
  "focus-ring mt-2 block min-h-12 w-full border bg-warm px-4 py-3 text-base text-charcoal placeholder:text-concrete/70";
const normal = "border-navy/20";
const invalid = "border-2 border-red-600 bg-red-50/50";

const fields = ["name", "phone", "email", "product", "quantity", "location", "message"] as const;

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <p id={id} aria-live="polite" className="mt-1.5 flex min-h-5 items-start gap-1.5 text-sm font-semibold text-red-700">
      {message ? (
        <>
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>{message}</span>
        </>
      ) : null}
    </p>
  );
}

export function EnquiryForm() {
  const params = useSearchParams();
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const {
    register, handleSubmit, reset, setValue, setFocus,
    formState: { errors, isSubmitted },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: { name: "", phone: "", email: "", product: "", quantity: "", location: "", message: "", website: "" },
  });

  useEffect(() => {
    const p = params.get("product");
    if (p) setValue("product", p);
  }, [params, setValue]);

  const [waLink, setWaLink] = useState("");

  function onSubmit(v: EnquiryInput) {
    setStatus("loading");
    const lines = [
      "New enquiry from the website",
      `Name: ${clean(v.name, 80)}`,
      `Phone: ${normalisePhone(v.phone)}`,
      v.email ? `Email: ${clean(v.email, 120)}` : null,
      `Product: ${clean(v.product, 120)}`,
      v.quantity ? `Quantity: ${clean(v.quantity, 60)}` : null,
      `Delivery location: ${clean(v.location, 120)}`,
      v.message ? `Message: ${clean(v.message, 500)}` : null,
    ].filter(Boolean) as string[];
    const link = whatsappHref(lines.join("\n"));
    if (!link) {
      setServerMsg("WhatsApp enquiries are not set up yet.");
      setStatus("error");
      return;
    }
    setWaLink(link);
    setStatus("success");
    reset();
    window.location.assign(link);
  }

  /** Nothing is sent while a field is invalid: reveal every error and jump to the first one. */
  function onInvalid(formErrors: FieldErrors<EnquiryInput>) {
    const first = fields.find((f) => formErrors[f]);
    if (first) setFocus(first);
  }

  if (status === "success") {
    return (
      <div role="status" className="mt-8 border border-green-700/30 bg-green-50 p-8 text-center">
        <CheckCircle2 className="mx-auto size-10 text-green-700" aria-hidden />
        <h4 className="mt-4 text-xl font-extrabold text-navy">Your enquiry is ready in WhatsApp.</h4>
        <p className="mt-2 text-charcoal/80">WhatsApp should have opened with your details filled in. Tap Send there to deliver it to us.</p>
        <a href={waLink} target="_blank" rel="noopener noreferrer" className="focus-ring mt-6 inline-flex min-h-12 items-center justify-center bg-[#25D366] px-6 text-sm font-bold text-white">Open WhatsApp</a>
        <button type="button" onClick={() => setStatus("idle")} className="focus-ring mt-6 min-h-12 px-5 text-sm font-semibold text-navy underline underline-offset-4">Send another enquiry</button>
      </div>
    );
  }

  const err = (k: keyof EnquiryInput) => errors[k]?.message as string | undefined;
  const box = (k: keyof EnquiryInput) => `${base} ${err(k) ? invalid : normal}`;
  const tel = telHref();
  const invalidCount = fields.filter((f) => errors[f]).length;
  const phoneField = register("phone");
  const nameField = register("name");
  const quantityField = register("quantity");
  /** Keeps the box to what the field accepts, then lets the form validate the result. */
  const mask =
    (field: ReturnType<typeof register>, clean: (v: string) => string) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      e.target.value = clean(e.target.value);
      field.onChange(e);
    };

  return (
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate className="mt-8 grid gap-6 sm:grid-cols-2" aria-busy={status === "loading"}>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>Website<input tabIndex={-1} autoComplete="off" {...register("website")} /></label>
      </div>

      {isSubmitted && invalidCount > 0 && (
        <div role="alert" className="flex gap-3 border border-red-700/30 bg-red-50 p-4 text-sm font-semibold text-red-800 sm:col-span-2">
          <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
          <p>
            {invalidCount === 1 ? "One field needs fixing" : `${invalidCount} fields need fixing`} before your enquiry can be sent. The first one is highlighted.
          </p>
        </div>
      )}

      <div>
        <label htmlFor="name" className="text-sm font-semibold text-navy">Full Name *</label>
        <input
          id="name"
          autoComplete="name"
          maxLength={80}
          placeholder="Your name"
          aria-invalid={!!errors.name}
          aria-describedby="name-e"
          className={box("name")}
          {...nameField}
          onChange={mask(nameField, nameInput)}
        />
        <FieldError id="name-e" message={err("name")} />
      </div>
      <div>
        <label htmlFor="phone" className="text-sm font-semibold text-navy">Phone Number *</label>
        <input
          id="phone"
          type="tel"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="tel-national"
          placeholder="10-digit mobile number"
          aria-invalid={!!errors.phone}
          aria-describedby="phone-e"
          className={box("phone")}
          {...phoneField}
          onChange={mask(phoneField, phoneInput)}
        />
        <FieldError id="phone-e" message={err("phone")} />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-semibold text-navy">Email <span className="font-normal text-concrete">(optional)</span></label>
        <input id="email" type="email" autoComplete="email" inputMode="email" maxLength={120} aria-invalid={!!errors.email} aria-describedby="email-e" className={box("email")} {...register("email")} />
        <FieldError id="email-e" message={err("email")} />
      </div>
      <div>
        <label htmlFor="product" className="text-sm font-semibold text-navy">Product Requirement *</label>
        <input id="product" maxLength={120} placeholder="e.g. Fly ash bricks, size or grade" aria-invalid={!!errors.product} aria-describedby="product-e" className={box("product")} {...register("product")} />
        <FieldError id="product-e" message={err("product")} />
      </div>
      <div>
        <label htmlFor="quantity" className="text-sm font-semibold text-navy">Estimated Quantity <span className="font-normal text-concrete">(bricks, optional)</span></label>
        <input
          id="quantity"
          inputMode="numeric"
          maxLength={20}
          placeholder="e.g. 10,000"
          aria-invalid={!!errors.quantity}
          aria-describedby="quantity-e"
          className={box("quantity")}
          {...quantityField}
          onChange={mask(quantityField, quantityInput)}
        />
        <FieldError id="quantity-e" message={err("quantity")} />
      </div>
      <div>
        <label htmlFor="location" className="text-sm font-semibold text-navy">Delivery Location *</label>
        <input id="location" autoComplete="address-level2" maxLength={120} placeholder="Village or town, district" aria-invalid={!!errors.location} aria-describedby="location-e" className={box("location")} {...register("location")} />
        <FieldError id="location-e" message={err("location")} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="text-sm font-semibold text-navy">Message <span className="font-normal text-concrete">(optional)</span></label>
        <textarea id="message" rows={4} maxLength={500} aria-invalid={!!errors.message} aria-describedby="message-e" className={box("message")} {...register("message")} />
        <FieldError id="message-e" message={err("message")} />
      </div>

      {status === "error" && (
        <div role="alert" className="flex gap-3 border border-red-700/30 bg-red-50 p-4 text-sm text-red-800 sm:col-span-2">
          <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
          <p>
            {serverMsg}
            {tel && <> You can also call us on <a className="font-semibold underline" href={tel}>{site.phone}</a>.</>}
          </p>
        </div>
      )}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "loading"}
          className="focus-ring inline-flex min-h-14 w-full items-center justify-center gap-2 bg-orange px-8 text-base font-bold text-white transition-colors hover:bg-[#d95a14] disabled:opacity-70 sm:w-auto"
        >
          {status === "loading" ? (<><Loader2 className="size-5 animate-spin" aria-hidden /> Sending…</>) : "Send Enquiry on WhatsApp"}
        </button>
        <p className="mt-3 text-sm text-concrete">Your enquiry opens in WhatsApp, ready for you to send. Nothing is sent until every required field is correct.</p>
      </div>
    </form>
  );
}
