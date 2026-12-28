import type { ReportLanguage } from "@/types";

export interface WhatsAppReportParams {
  phone?: string;
  workspaceName: string;
  studentName: string;
  testTitle: string;
  score: number;
  total: number;
  strongTopics: string[];
  weakTopics: string[];
  language?: ReportLanguage;
}

/**
 * Normalizes a phone number for wa.me links.
 * - Strips spaces, dashes, brackets, and leading +.
 * - If 10 digits (standard Indian mobile), prefixes country code "91".
 */
export function normalizeWhatsAppPhone(phone?: string): string {
  const digits = (phone ?? "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function formatWhatsAppMessage({
  workspaceName,
  studentName,
  testTitle,
  score,
  total,
  strongTopics,
  weakTopics,
  language = "en",
}: Omit<WhatsAppReportParams, "phone">): string {
  const strong = strongTopics.length > 0 ? strongTopics.join(", ") : "Keep building consistency";
  const weak = weakTopics.length > 0 ? weakTopics.join(", ") : "None! Great mastery";

  if (language === "hi") {
    const strongHi = strongTopics.length > 0 ? strongTopics.join(", ") : "लगातार अभ्यास जारी रखें";
    const weakHi = weakTopics.length > 0 ? weakTopics.join(", ") : "कोई नहीं — शानदार प्रदर्शन!";
    return `साप्ताहिक प्रगति रिपोर्ट - ${workspaceName}: ${studentName} ने "${testTitle}" में ${score}/${total} अंक प्राप्त किए। मजबूत विषय: ${strongHi}। अभ्यास की आवश्यकता: ${weakHi}।`;
  }

  return `Weekly Progress Report - ${workspaceName}: ${studentName} scored ${score}/${total} in ${testTitle}. Strong: ${strong}. Needs practice: ${weak}.`;
}

/**
 * Zero-cost WhatsApp share link using https://wa.me/
 * Works natively on Android, iOS, and WhatsApp Web with zero paid API providers.
 */
export function buildWhatsAppShareUrl(params: WhatsAppReportParams): string {
  const normalizedPhone = normalizeWhatsAppPhone(params.phone);
  const message = formatWhatsAppMessage(params);
  const encoded = encodeURIComponent(message);
  if (normalizedPhone) {
    return `https://wa.me/${normalizedPhone}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
