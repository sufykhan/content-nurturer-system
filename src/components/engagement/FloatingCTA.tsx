import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Rocket, X } from "lucide-react";
import { Link } from "react-router-dom";

export const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show CTA after scrolling down 500px
      if (window.scrollY > 500 && !isDismissed) {
        setIsVisible(true);
      } else if (window.scrollY <= 500) {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDismissed]);

  const handleDismiss = () => {
    setIsDismissed(true);
    setIsVisible(false);
  };

  if (!isVisible || isDismissed) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-500">
      <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 group">
        <button
          onClick={handleDismiss}
          className="absolute -top-2 -right-2 bg-gray-800 hover:bg-gray-900 text-white rounded-full p-1 transition-colors"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>

        <Link to="/problems">
          <Button
            size="lg"
            className="bg-transparent hover:bg-white/10 text-white border-0 px-6 py-6 rounded-full group-hover:scale-105 transition-transform"
          >
            <Rocket className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
            <div className="text-left">
              <div className="font-bold text-base">Start Learning</div>
              <div className="text-xs opacity-90">Solve your first problem</div>
            </div>
          </Button>
        </Link>
      </div>
    </div>
  );
};
