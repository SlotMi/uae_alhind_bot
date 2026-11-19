// Auto-generated configuration for Alhind ICAC India UAE AutoBot

export const config = {
  botName: "Alhind ICAC India UAE",
  country: "United Arab Emirates",
  provider: "Alhind/ICAC",
  destination: "India",
  loginUrl: "https://consularsevainuae.com",
  centers: [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
  "Al Ain"
],
  visaCategories: [
  "Tourism",
  "Business",
  "Entry Visa",
  "Medical",
  "Work",
  "Student",
  "Passport Renewal",
  "Consular Services"
],
  defaultPolling: {
    minIntervalSeconds: 30,
    maxIntervalSeconds: 60,
  },
  alerts: {
    telegram: {
      supportUser: "iqrouter",
    },
    whatsapp: {
      supportNumber: "+201200655872",
    },
  },
} as const;

export type RouteConfig = typeof config;
