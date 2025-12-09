import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const FloatingCallButton = () => {
  const phoneLink = "tel:0782296754";
  const whatsappLink = "https://wa.me/33782296754";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter sur WhatsApp"
      >
        <Button
          size="icon"
          className="w-14 h-14 md:w-16 md:h-16 rounded-full shadow-hover hover:scale-110 transition-transform bg-green-500 hover:bg-green-600 text-white"
        >
          <MessageCircle className="w-6 h-6 md:w-7 md:h-7" />
        </Button>
      </a>
      <a
        href={phoneLink}
        aria-label="Appeler maintenant"
      >
        <Button
          variant="cta"
          size="icon"
          className="w-14 h-14 md:w-16 md:h-16 rounded-full shadow-hover hover:scale-110 transition-transform"
        >
          <Phone className="w-6 h-6 md:w-7 md:h-7" />
        </Button>
      </a>
    </div>
  );
};

export default FloatingCallButton;
