import { z } from "zod";

export const budgets = ["Not sure yet", "Under ₹1 lakh", "₹1 to 3 lakh", "₹3 to 10 lakh", "₹10 lakh+"] as const;

export const enquiryTypes = {
  project: "Discuss a project",
  proposal: "Request a proposal",
  consultation: "Book a consultation",
  demo: "Product demo",
} as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.email("Please enter a valid email address").max(160),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s()-]{6,19}$/, "Please enter a valid phone number")
    .optional()
    .or(z.literal("")),
  service: z.string({ error: "Please choose what you're interested in" }).trim().min(1, "Please choose what you're interested in").max(80),
  budget: z.enum(budgets).optional().or(z.literal("")),
  type: z.enum(Object.keys(enquiryTypes) as [keyof typeof enquiryTypes]).default("project"),
  details: z.string().trim().min(20, "Please share a little more detail (at least 20 characters)").max(5000),
  consent: z.literal("on", { message: "Please agree so we can contact you" }),
});

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<keyof z.infer<typeof enquirySchema>, string>>;
  values?: Record<string, string>;
};
