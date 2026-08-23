export const emailjsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "",
  consultationTemplate:
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_CONSULTATION || "",
  trainerTemplate: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_TRAINER || "",
};

export function emailjsReady(template: "consultation" | "trainer") {
  const { serviceId, publicKey, consultationTemplate, trainerTemplate } =
    emailjsConfig;
  const templateId =
    template === "consultation" ? consultationTemplate : trainerTemplate;
  return Boolean(serviceId && publicKey && templateId);
}
