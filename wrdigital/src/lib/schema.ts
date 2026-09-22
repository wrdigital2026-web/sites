import { z } from "zod";

export const serviceOptions = [
  "Site Institucional",
  "Loja Virtual",
  "Landing Page",
  "Tráfego Pago",
  "Social Media",
  "SEO",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome completo"),
  company: z.string().trim().min(2, "Informe o nome da empresa"),
  phone: z
    .string()
    .trim()
    .min(10, "Informe um telefone com DDD"),
  email: z.string().trim().email("Informe um e-mail válido"),
  service: z.enum(serviceOptions, "Selecione o serviço de interesse"),
  message: z.string().trim().min(10, "Conte um pouco mais (mínimo 10 caracteres)"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
