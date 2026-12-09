import { z } from "zod";

/** Digits only, with the +91 or leading 0 stripped, so 98765 43210 and +91 98765 43210 both pass. */
export const normalisePhone = (value: string) => {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
};

/** Trim, drop control characters, and collapse runs of whitespace before anything is sent. */
export const clean = (value: string, max = 500) =>
  value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

const optional = (max: number, message: string) =>
  z.union([z.literal(""), z.string().trim().max(max, message)]).optional();

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(80, "Please keep your name under 80 characters")
    .regex(/^[A-Za-z\u0900-\u097F][A-Za-z\u0900-\u097F\s.'-]*$/, "Use letters only in your name"),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your mobile number")
    .refine((v) => /^[6-9]\d{9}$/.test(normalisePhone(v)), "Enter a 10-digit mobile number starting with 6, 7, 8 or 9"),
  email: z
    .union([z.literal(""), z.string().trim().email("Enter a valid email address").max(120, "Email is too long")])
    .optional(),
  product: z
    .string()
    .trim()
    .min(2, "Tell us what you need")
    .max(120, "Please keep this under 120 characters"),
  quantity: z
    .string()
    .trim()
    .max(60, "Please keep this under 60 characters")
    .refine((v) => v === "" || /\d/.test(v), "Enter a quantity, for example 10,000 bricks")
    .optional(),
  location: z
    .string()
    .trim()
    .min(2, "Enter the delivery location")
    .max(120, "Please keep this under 120 characters"),
  message: optional(500, "Please keep your message under 500 characters"),
  /** honeypot: real users never fill this */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
