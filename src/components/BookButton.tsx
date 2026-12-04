import { ArrowUpRight } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { bookingLink, bookLabel } from "@/data/consultations";
import { useLanguage } from "./LanguageProvider";

/** The one booking CTA used across the site: same label everywhere, opens WhatsApp with the subject filled in. */
export default function BookButton({ subject, variant = "default", className = "" }: { subject: string; variant?: ButtonProps["variant"]; className?: string }) {
  const { t } = useLanguage();
  return <Button asChild variant={variant} size="lg" className={`h-12 ${className}`}><a href={bookingLink(subject)} target="_blank" rel="noopener noreferrer">{t(bookLabel.zh, bookLabel.en)}<ArrowUpRight /></a></Button>;
}
