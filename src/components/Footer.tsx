import { useEffect, useRef, useState } from "react";
import { LoaderCircle, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
  </svg>
);

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

export const Footer = () => {
  const [openingDestination, setOpeningDestination] = useState<string | null>(null);
  const destinationTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (destinationTimer.current !== null) {
      window.clearTimeout(destinationTimer.current);
    }
  }, []);

  const showDestinationTransition = (destination: string) => {
    if (destinationTimer.current !== null) {
      window.clearTimeout(destinationTimer.current);
    }
    setOpeningDestination(destination);
    destinationTimer.current = window.setTimeout(() => {
      setOpeningDestination(null);
      destinationTimer.current = null;
    }, 900);
  };

  return (
    <footer className="bg-black text-primary-foreground py-12 lg:py-16 relative">
      <div className="footer-gradient-border absolute top-0 left-0 right-0" />
      <div className="container mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-8 md:gap-8 lg:gap-12 mb-8">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 bg-gradient-accent bg-clip-text text-transparent">
              Sista Events And Rentals
            </h3>
            <p className="text-primary-foreground/80 text-xs sm:text-sm">
              Creating unforgettable moments with a sizeable budget. <span className="text-primary-foreground/60">since 2018</span>            
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-sm sm:text-base">Quick Links</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#services" className="text-primary-foreground/80 hover:text-accent transition-colors duration-200 inline-flex items-center gap-1.5 group">
                  Services
                </a>
              </li>
              <li>
                <a href="#featured" className="text-primary-foreground/80 hover:text-accent transition-colors duration-200 inline-flex items-center gap-1.5 group">
                  logistics
                </a>
              </li>
              <li>
                <a href="#about" className="text-primary-foreground/80 hover:text-accent transition-colors duration-200 inline-flex items-center gap-1.5 group">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-primary-foreground/80 hover:text-accent transition-colors duration-200 inline-flex items-center gap-1.5 group">
                  Booking
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-sm sm:text-base">Services</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-primary-foreground/80">
              <li className="flex items-center gap-1.5">
                
                Furniture Rentals
              </li>
              <li className="flex items-center gap-1.5">
                
                Tents & Canopies
              </li>
              <li className="flex items-center gap-1.5">
                
                Decorative Accessories
              </li>
              <li className="flex items-center gap-1.5">
                
                Backdrops
              </li>
              <li className="flex items-center gap-1.5">
                
                Event Lighting
              </li>
              <li className="flex items-center gap-1.5">
                
                Event Consultation
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <h4 className="font-semibold mb-3 text-sm sm:text-base">Follow Us</h4>
            <div className="flex gap-3 mb-4">
              <a
                href="https://instagram.com/sistaevents.rentals"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => showDestinationTransition("Instagram")}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary-foreground/10 hover:bg-accent/20 active:scale-90 flex items-center justify-center transition-all duration-200 group hover:scale-110"
                aria-label="Instagram"
                aria-busy={openingDestination === "Instagram"}
              >
                {openingDestination === "Instagram"
                  ? <LoaderCircle className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                  : <InstagramIcon className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />}
              </a>
              <a
                href="https://tiktok.com/@sistaevents.rentals"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => showDestinationTransition("TikTok")}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary-foreground/10 hover:bg-accent/20 active:scale-90 flex items-center justify-center transition-all duration-200 group hover:scale-110"
                aria-label="TikTok"
                aria-busy={openingDestination === "TikTok"}
              >
                {openingDestination === "TikTok"
                  ? <LoaderCircle className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                  : <TikTokIcon className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />}
              </a>
            </div>
            <div className="space-y-2 text-xs sm:text-sm text-primary-foreground/80">
              <a href="mailto:info@sistaevents.com" className="flex items-center gap-2 hover:text-accent transition-colors duration-200">
                <Mail className="w-4 h-4" />
                <span>info@sistaevents.com</span>
              </a>
              <a href="tel:0555182969" className="flex items-center gap-2 hover:text-accent transition-colors duration-200">
                <Phone className="w-4 h-4" />
                <span>(+233) 555182969</span>
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Sista+Events+and+Rentals+Kingstown"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => showDestinationTransition("Google Maps")}
                className="flex items-center gap-2 hover:text-accent transition-colors duration-200"
                aria-busy={openingDestination === "Google Maps"}
              >
                {openingDestination === "Google Maps"
                  ? <LoaderCircle className="w-4 h-4 animate-spin" />
                  : <MapPin className="w-4 h-4" />}
                <span>Amanfro-Kingstown,Kasoa</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60">
          <p>
            <Link
              to="/privacy-policy"
              className="hover:text-accent transition-colors duration-200 cursor-pointer"
            >
              &copy; {new Date().getFullYear()} Sista Events And Rentals. All rights reserved.
            </Link>
          </p>
          <p className="mt-1">
            Bxdevo - powered by <span className="text-sky-300 font-medium">BX TECHNOLOGIES </span>
          </p>
        </div>
      </div>
      {openingDestination && (
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="fixed bottom-5 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/20 bg-slate-900/90 px-4 py-2.5 text-sm font-medium text-white shadow-xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-2 duration-200"
        >
          <LoaderCircle className="h-4 w-4 animate-spin text-amber-300" />
          <span>Opening {openingDestination}…</span>
        </div>
      )}
    </footer>
  );
};
