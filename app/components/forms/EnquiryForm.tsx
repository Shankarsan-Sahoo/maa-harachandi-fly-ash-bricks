"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { clean, enquirySchema, normalisePhone, type EnquiryInput } from "@/lib/validations/enquiry";
import { site, telHref, whatsappHref } from "@/config/site";

type Status = "idle" | "loading" | "success" | "error";

const field =
  "focus-ring mt-2 block min-h-12 w-full border border-navy/20 bg-warm px-4 py-3 text-base text-charcoal placeholder:text-concrete/70 aria-[invalid=true]:border-red-600";

export function EnquiryForm() {
  const params = useSearchParams();
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const {
    register, handleSubmit, reset, setValue, formState: { errors },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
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
  const tel = telHref();

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 grid gap-6 sm:grid-cols-2" aria-busy={status === "loading"}>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>Website<input tabIndex={-1} autoComplete="off" {...register("website")} /></label>
      </div>

      <div>
        <label htmlFor="name" className="text-sm font-semibold text-navy">Full Name *</label>
        <input id="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="name-e" className={field} {...register("name")} />
        <p id="name-e" className="mt-1 min-h-5 text-sm text-red-700">{err("name")}</p>
      </div>
      <div>
        <label htmlFor="phone" className="text-sm font-semibold text-navy">Phone Number *</label>
        <input id="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" aria-invalid={!!errors.phone} aria-describedby="phone-e" className={field} {...register("phone")} />
        <p id="phone-e" className="mt-1 min-h-5 text-sm text-red-700">{err("phone")}</p>
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-semibold text-navy">Email <span className="font-normal text-concrete">(optional)</span></label>
        <input id="email" type="email" autoComplete="email" inputMode="email" aria-invalid={!!errors.email} aria-describedby="email-e" className={field} {...register("email")} />
        <p id="email-e" className="mt-1 min-h-5 text-sm text-red-700">{err("email")}</p>
      </div>
      <div>
        <label htmlFor="product" className="text-sm font-semibold text-navy">Product Requirement *</label>
        <input id="product" placeholder="e.g. Fly ash bricks, size or grade" aria-invalid={!!errors.product} aria-describedby="product-e" className={field} {...register("product")} />
        <p id="product-e" className="mt-1 min-h-5 text-sm text-red-700">{err("product")}</p>
      </div>
      <div>
        <label htmlFor="quantity" className="text-sm font-semibold text-navy">Estimated Quantity</label>
        <input id="quantity" placeholder="e.g. 10,000 bricks" aria-invalid={!!errors.quantity} aria-describedby="quantity-e" className={field} {...register("quantity")} />
        <p id="quantity-e" className="mt-1 min-h-5 text-sm text-red-700">{err("quantity")}</p>
      </div>
      <div>
        <label htmlFor="location" className="text-sm font-semibold text-navy">Delivery Location *</label>
        <input id="location" autoComplete="address-level2" aria-invalid={!!errors.location} aria-describedby="location-e" className={field} {...register("location")} />
        <p id="location-e" className="mt-1 min-h-5 text-sm text-red-700">{err("location")}</p>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="text-sm font-semibold text-navy">Message</label>
        <textarea id="message" rows={4} aria-invalid={!!errors.message} aria-describedby="message-e" className={field} {...register("message")} />
        <p id="message-e" className="mt-1 min-h-5 text-sm text-red-700">{err("message")}</p>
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
      </div>
    </form>
  );
}
