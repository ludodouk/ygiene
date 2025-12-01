import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const FloatingCallButton = () => {
  const phoneLink = "tel:0782296754";

  return (
    <a
      href={phoneLink}
      className="fixed bottom-6 right-6 z-50 lg:hidden animate-bounce"
    >
      <Button
        variant="cta"
        size="icon"
        className="w-16 h-16 rounded-full shadow-hover"
      >
        <Phone className="w-7 h-7" />
      </Button>
    </a>
  );
};

export default FloatingCallButton;
