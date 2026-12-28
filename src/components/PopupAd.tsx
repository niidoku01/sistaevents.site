import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useNavigate } from "react-router-dom";
import { ConfettiBurst } from "@/components/ConfettiBurst";
import { adTitle, isCelebrationAd } from "@/lib/popupAdCelebration";

const POPUP_DISMISS_KEY = "homepagePopupDismissedAt";
const DISMISS_DURATION_MS = 1000 * 60 * 60 * 12;
const ANIMATION_DURATION_MS = 300;

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

const PopupAdWithConvex = () => {
  const ad = useQuery(api.popupAds.getActivePopupAd);
  const [open, setOpen] = useState(false);
  const [canShow, setCanShow] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const navigate = useNavigate();
  const closeTimeoutRef = useRef<number | null>(null);
  const openRafRef = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  // Cleanup timeouts / animation frames on unmount
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
        closeTimeoutRef.current = null;
      }
      if (openRafRef.current !== null) {
        cancelAnimationFrame(openRafRef.current);
        openRafRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    try {
      const dismissedAt = Number(localStorage.getItem(POPUP_DISMISS_KEY) || "0");
      if (!dismissedAt) {
        setCanShow(true);
        return;
      }
      setCanShow(Date.now() - dismissedAt > DISMISS_DURATION_MS);
    } catch {
      setCanShow(true);
    }
  }, []);

  useEffect(() => {
    if (ad && canShow && ad.imageUrl) {
      setOpen(false);
      setAnimateIn(false);
      // Small delay to ensure clean animation restart
      const startTimeout = window.setTimeout(() => {
        setOpen(true);
        openRafRef.current = requestAnimationFrame(() => {
          openRafRef.current = requestAnimationFrame(() => {
            setAnimateIn(true);
          });
        });
      }, 50);

      return () => {
        window.clearTimeout(startTimeout);
        if (openRafRef.current !== null) {
          cancelAnimationFrame(openRafRef.current);
          openRafRef.current = null;
        }
      };
    } else if (!ad) {
      setOpen(false);
      setAnimateIn(false);
    }

    return () => {
      if (openRafRef.current !== null) {
        cancelAnimationFrame(openRafRef.current);
        openRafRef.current = null;
      }
    };
  }, [ad, canShow, ad?._id]);

  const handleClose = useCallback(() => {
    setAnimateIn(false);
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpen(false);
      try {
        localStorage.setItem(POPUP_DISMISS_KEY, String(Date.now()));
      } catch {
        // Ignore storage failures.
      }
      closeTimeoutRef.current = null;
    }, ANIMATION_DURATION_MS);
  }, []);

  // Lock background scrolling, focus the close button, and support Escape /
  // keyboard focus cycling while the dialog is open.
  useEffect(() => {
    if (!open) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !dialogRef.current.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !dialogRef.current.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [open, handleClose]);

  const handleCtaClick = () => {
    const ctaUrl = ad?.ctaUrl?.trim() ?? "";
    handleClose();
    setTimeout(() => {
      if (/^https?:\/\//i.test(ctaUrl)) {
        window.location.assign(ctaUrl);
        return;
      }
      navigate("/");
      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }, ANIMATION_DURATION_MS);
  };

  if (!ad || !open || !ad.imageUrl) return null;

  const celebratory = isCelebrationAd(ad);
  const title = adTitle(ad);
  const message = ad.message?.trim() ?? "";
  const ctaText = ad.ctaText?.trim() || "Book Now";
  const hasCopy = Boolean(title || message);

  return (
    <div
      className={`glass-ad-backdrop fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-3 opacity-0 transition-opacity duration-300 ease-out sm:p-5 ${
        animateIn ? "opacity-100" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? "popup-ad-title" : undefined}
      aria-describedby={message ? "popup-ad-message" : undefined}
      aria-label={title ? undefined : "Promotion"}
      onClick={handleClose}
    >
      {celebratory && animateIn && (
        <ConfettiBurst className="absolute inset-0 z-30" count={130} distance="130vh" />
      )}

      <div
        className={`relative z-10 max-h-[calc(100dvh-1.5rem)] w-full max-w-[min(94vw,760px)] will-change-transform ${
          animateIn ? "animate-bounce-in" : "scale-90 opacity-0 translate-y-6"
        }`}
      >
        <div
          ref={dialogRef}
          className={`glass-ad-card relative max-h-[calc(100dvh-1.5rem)] w-full overflow-y-auto overscroll-contain rounded-xl sm:rounded-2xl ${
            celebratory
              ? "shadow-[0_0_64px_rgba(251,191,36,0.4)]"
              : ""
          }`}
          onClick={(event) => event.stopPropagation()}
        >
          <span
            aria-label="Advertisement"
            className="absolute left-2 top-2 z-20 rounded-full border border-white/25 bg-slate-950/75 px-1.5 py-0.5 text-[9px] font-semibold uppercase leading-none tracking-wider text-white shadow-sm backdrop-blur-md sm:left-2.5 sm:top-2.5"
          >
            Ad
          </span>

          <button
            ref={closeButtonRef}
            onClick={handleClose}
            aria-label="Close popup ad"
            className="absolute right-2 top-2 z-20 rounded-full border border-white/25 bg-slate-950/70 p-1 text-white shadow-md backdrop-blur-xl transition-colors hover:bg-slate-950/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 sm:right-2.5 sm:top-2.5 sm:p-1.5"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          <div className="relative flex w-full items-center justify-center overflow-hidden bg-slate-950/15">
            <img
              src={ad.imageUrl}
              alt={title || "Promotion"}
              className="block max-h-[64dvh] w-full object-contain sm:max-h-[70dvh]"
              style={{ imageRendering: "auto", filter: "contrast(1.03) saturate(1.04)" }}
              loading="eager"
              decoding="sync"
              fetchpriority="high"
              sizes="(max-width: 640px) 94vw, min(760px, 92vw)"
              width={1200}
              height={600}
            />
          </div>

          <div
            className={`border-t border-white/20 bg-slate-950/65 px-3 py-2 backdrop-blur-md sm:px-4 sm:py-2.5 ${
              hasCopy
                ? "flex flex-col items-center gap-1.5 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:text-left"
                : "flex justify-center"
            }`}
          >
            {hasCopy && (
              <div className="min-w-0 flex-1">
                {title && (
                  <h2 id="popup-ad-title" className="truncate text-[11px] font-semibold leading-tight text-white sm:text-xs">
                    {title}
                  </h2>
                )}
                {message && (
                  <p id="popup-ad-message" className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-slate-200/90 sm:text-[11px]">
                    {message}
                  </p>
                )}
              </div>
            )}

            <button
              onClick={handleCtaClick}
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-linear-to-r from-[#FFD700] via-amber-400 to-amber-500 px-3 py-1 text-[10px] font-bold text-slate-950 shadow-[0_4px_14px_rgba(251,191,36,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_6px_18px_rgba(251,191,36,0.4)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-950 sm:px-3.5 sm:py-1.5 sm:text-[11px]"
            >
              {ctaText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PopupAd = () => {
  return <PopupAdWithConvex />;
};
