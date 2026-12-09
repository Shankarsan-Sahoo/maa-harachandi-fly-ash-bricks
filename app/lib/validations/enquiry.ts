import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{8,15}$/, "Enter a valid phone number"),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email").max(120)]).optional(),
  product: z.string().trim().min(2, "Tell us what you need").max(120),
  quantity: z.string().trim().max(60).optional().or(z.literal("")),
  location: z.string().trim().min(2, "Enter the delivery location").max(120),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
  /** honeypot: real users never fill this */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
