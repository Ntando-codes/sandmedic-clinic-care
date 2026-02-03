import { forwardRef } from "react";
import { MessageCircle } from "lucide-react";

export const WhatsAppButton = forwardRef<HTMLAnchorElement>(function WhatsAppButton(_, ref) {
  const phoneNumber = "27678184734"; // South Africa format without +
  const message = encodeURIComponent("Hello SandMedic Healthcare, I would like to enquire about your services.");
  
  return (
    <a
      ref={ref}
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-7 w-7 fill-current" />
    </a>
  );
});
