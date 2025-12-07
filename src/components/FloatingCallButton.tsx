import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const FloatingCallButton = () => {
  const phoneLink = "tel:0782296754";

  return (
    <a
      href={phoneLink}
      className="fixed bottom-6 right-6 z-50"
      aria-label="Appeler maintenant"
    >
      <Button
        variant="cta"
        size="icon"
        className="w-14 h-14 md:w-16 md:h-16 rounded-full shadow-hover animate-pulse hover:animate-none hover:scale-110 transition-transform"
      >
        <Phone className="w-6 h-6 md:w-7 md:h-7" />
      </Button>
    </a>
  );
};

export default FloatingCallButton;
