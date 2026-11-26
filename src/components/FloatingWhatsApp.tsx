import { generalMessage, whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Round chat button pinned to the bottom-right of every page. */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(generalMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#128c7e] text-white shadow-lg ring-2 ring-white/70 transition-transform hover:scale-105 hover:bg-[#0f7a6d]"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
