import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { images } from "@/lib/imageImports";
import { getLogisticsAvailability, LOGISTICS_AVAILABILITY_EVENT } from "@/lib/logisticsAvailability";
import { preloadImages } from "@/lib/imagePreload";
type ResponsiveImage = { src: string; srcset?: string };
export type FeaturedItem = {
  key: string;
  title: string;
  category: string;
  description: string;
  available: boolean;
  images: ResponsiveImage[];
  imageDescriptions?: string[];
};

const featuredItems: FeaturedItem[] = [
  {
    key: "crystal-lighting",
    title: "Crystal lighting",
    category: "Lighting",
    description: "Rental option",
    available: true,
    images: [
      images.lights.light3,
      images.lights.light4,
      images.lights.light2,
      images.lights.light1,
      images.lights.light5,
    ],
  },
  {
    key: "chairs",
    title: "Chairs",
    category: "Seating",
    description: "Rental option",
    available: true,
    images: [
      images.chairs.chair4,
      images.chairs.chair2,
      images.chairs.chair3,
      images.chairs.chair1,
      images.chairs.chair5,
      images.chairs.chair6,
    ],
  },
  {
    key: "tables",
    title: "Tables",
    category: "Setup",
    description: "Rental option",
    available: true,
    images: [
      images.tables.table2,
      images.tables.table3,
    ],
  },
  {
    key: "stretch-tents",
    title: "Stretch Tents",
    category: "Outdoor coverage",
    description: "Rental option",
    available: true,
    images: [
      images.tents.tent3,
      images.tents.tent2,
      images.tents.tent1,
      images.tents.tent4,
    ],
  },
  {
    key: "decoratives items ",
    title: "Decorative items",
    category: "Aesthetics",
    description: "Rental option",
    available: true,
    images: [
      images.flatware.flatware2,
      images.flatware.flatware5,
      images.others.other1,
      images.others.other3,
      images.others.other4,
      images.others.other5,
      images.others.other6,
      images.others.other7,
      images.others.other8,
      images.others.other9,
    ],
  },
  {
    key: "floral-arrangements",
    title: "Floral Arrangements",
    category: "Decor",
    description: "",
    available: true,
    images: [
      images.misc.sistaEvents,
      images.flowers.flower1,
      images.flowers.flower2,
      images.flowers.flower3,
      images.flowers.flower4,
      images.flowers.flower5,
    ],
    imageDescriptions: [
      "Rental option",
      "Rental option",
      "Sales option",
      "Rental option",
      "Sales option",
      "Sales option"
    ],
  },
];
 

export const Featured = () => {
  const [selectedItem, setSelectedItem] = useState<FeaturedItem | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [availabilityState, setAvailabilityState] = useState(getLogisticsAvailability());
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateAvailability = () => {
      setAvailabilityState(getLogisticsAvailability());
    };

    window.addEventListener(LOGISTICS_AVAILABILITY_EVENT, updateAvailability);
    window.addEventListener("storage", updateAvailability);

    return () => {
      window.removeEventListener(LOGISTICS_AVAILABILITY_EVENT, updateAvailability);
      window.removeEventListener("storage", updateAvailability);
    };
  }, []);

  const availabilityMap = new Map(Object.entries(availabilityState.items));
  const imageAvailabilityMap = new Map(
    Object.entries(availabilityState.images)
  );

  const featuredItemsWithAvailability = featuredItems.map((item) => {
    const enabledEntries = item.images
      .map((img, imageIndex) => ({
        img,
        imageIndex,
        description: item.imageDescriptions?.[imageIndex],
      }))
      .filter((entry) => imageAvailabilityMap.get(`${item.key}:${entry.imageIndex}`) ?? true);

    const hasEnabledImages = enabledEntries.length > 0;

    return {
      ...item,
      available: (availabilityMap.get(item.key) ?? item.available) && hasEnabledImages,
      images: hasEnabledImages ? enabledEntries.map((entry) => entry.img) : [],
      imageDescriptions: item.imageDescriptions
        ? hasEnabledImages
          ? enabledEntries.map((entry) => entry.description ?? "")
          : []
        : undefined,
    };
  });

  const openGallery = (item: FeaturedItem, index: number = 0) => {
    setSelectedItem(item);
    setCurrentImageIndex(index);
  };

  const closeGallery = () => {
    setSelectedItem(null);
    setCurrentImageIndex(0);
  };

  // Preload the neighbouring full-size photos so arrow/thumbnail navigation is
  // instant instead of showing a blank frame.
  useEffect(() => {
    if (!selectedItem || selectedItem.images.length === 0) return;
    const count = selectedItem.images.length;
    preloadImages(
      [
        selectedItem.images[(currentImageIndex - 1 + count) % count],
        selectedItem.images[currentImageIndex % count],
        selectedItem.images[(currentImageIndex + 1) % count],
      ],
      "100vw"
    );
  }, [selectedItem, currentImageIndex]);

  const nextImage = () => {
    if (selectedItem) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedItem.images.length);
    }
  };

  const prevImage = () => {
    if (selectedItem) {
      setCurrentImageIndex((prev) => (prev - 1 + selectedItem.images.length) % selectedItem.images.length);
    }
  };

  return (
    <section id="featured" className="py-20 lg:py-25 bg-background">
      <div className="container mx-auto px-3 lg:px-5">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-reveal>
            Event Logistics
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" data-reveal-stagger>
          {featuredItemsWithAvailability.map((item) => {
            // For Floral Arrangements, show per-image description
            const isFloral = item.title === "Floral Arrangements" && item.imageDescriptions;
            const previewIdx = 0;
            const previewDesc = isFloral
              ? item.imageDescriptions?.[previewIdx] ?? item.description
              : item.description;
            return (
              <Card
                key={item.key}
                className="group overflow-hidden card-glow hover:shadow-elegant hover:border-accent/30 transition-all duration-300 hover:-translate-y-1 border-border cursor-pointer active:scale-[0.98]"
                data-reveal
                data-reveal-item
                tabIndex={item.images.length > 0 ? 0 : -1}
                role="button"
                aria-label={item.images.length > 0 ? `View ${item.title} gallery` : `${item.title} has no images`}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && item.images.length > 0) {
                    e.preventDefault();
                    openGallery(item, previewIdx);
                  }
                }}
                onClick={() => {
                  if (item.images.length === 0) {
                    return;
                  }
                  openGallery(item, previewIdx);
                }}
              >
                <div className={`aspect-[4/3] relative overflow-hidden flex items-center justify-center ${
                  item.category === "Aesthetics" || item.category === "Decor" ? "bg-white/5 p-0" : "bg-white/5 p-3"
                }`}>
                  {item.images.length > 0 ? (
                    <img
                      src={item.images[previewIdx].src}
                      srcSet={item.images[previewIdx].srcset}
                      alt={item.title}
                      className={`w-full h-full transition-transform duration-300 group-hover:scale-105 ${
                        item.category === "Aesthetics" || item.category === "Decor" ? "object-cover" : "object-contain"
                      }`}
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      width={800}
                      height={600}
                    />
                  ) : (
                    <div className="text-sm text-muted-foreground">No image enabled</div>
                  )}
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {item.category}
                    </Badge>
                    <span className={`text-xs font-semibold ${item.available ? "text-emerald-600" : "text-red-600"}`}>
                      {item.available ? "Available" : "Rented Out"}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {previewDesc}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Image Gallery Dialog */}
      <Dialog open={!!selectedItem} onOpenChange={closeGallery}>
        <DialogContent
          overlayClassName="z-[80]"
          className="z-[81] flex h-[92dvh] max-h-[calc(100dvh-1rem)] w-[calc(100vw-1rem)] max-w-6xl flex-col overflow-hidden rounded-xl border-white/10 bg-black/95 p-0 text-white shadow-2xl sm:rounded-2xl [&>button]:right-3 [&>button]:top-3 [&>button]:z-50 [&>button]:rounded-full [&>button]:border [&>button]:border-white/20 [&>button]:bg-black/70 [&>button]:p-2 [&>button]:text-white [&>button]:opacity-100 [&>button]:hover:bg-black"
        >
          {selectedItem && (
            <div className="relative w-full h-full min-h-0 flex flex-col">
              <div
                className="relative flex w-full min-h-0 flex-1 touch-pan-y items-center justify-center p-2 sm:p-4 md:p-6"
                onTouchStart={(event) => {
                  touchStartX.current = event.changedTouches[0]?.clientX ?? null;
                }}
                onTouchEnd={(event) => {
                  const endX = event.changedTouches[0]?.clientX;
                  const startX = touchStartX.current;
                  touchStartX.current = null;
                  if (startX === null || endX === undefined || selectedItem.images.length < 2) return;
                  const swipeDistance = endX - startX;
                  if (Math.abs(swipeDistance) < 48) return;
                  if (swipeDistance < 0) nextImage();
                  else prevImage();
                }}
              >
                <img
                  src={selectedItem.images[currentImageIndex].src}
                  srcSet={selectedItem.images[currentImageIndex].srcset}
                  alt={`${selectedItem.title} - Image ${currentImageIndex + 1}`}
                  className="h-full w-full object-contain"
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                  sizes="100vw"
                  width={1600}
                  height={1200}
                  draggable={false}
                />

                {selectedItem.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      aria-label="View previous image"
                      className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/70 p-2.5 text-white shadow-lg transition-colors hover:bg-black/90 sm:left-4 sm:p-3"
                    >
                      <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      aria-label="View next image"
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/70 p-2.5 text-white shadow-lg transition-colors hover:bg-black/90 sm:right-4 sm:p-3"
                    >
                      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="shrink-0 border-t border-white/10 px-3 py-3 sm:px-5 sm:py-4">
                <div className="mb-2 flex items-center justify-between gap-3 pr-10">
                  <Badge variant="secondary" className="text-xs">
                    {selectedItem.category}
                  </Badge>
                  <span className="text-xs tabular-nums text-white/70" aria-live="polite">
                    {currentImageIndex + 1} / {selectedItem.images.length}
                  </span>
                </div>
                <DialogTitle className="mb-1 text-base font-semibold text-white sm:text-lg">
                  {selectedItem.title}
                </DialogTitle>
                <p className="text-gray-300 text-xs sm:text-sm mb-3">
                  {selectedItem.title === "Floral Arrangements" && selectedItem.imageDescriptions
                    ? selectedItem.imageDescriptions[currentImageIndex]
                    : selectedItem.description}
                </p>

                {/* Thumbnail navigation */}
                <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain pb-1">
                  {selectedItem.images.map((img, idx) => (
                    <button
                      key={`${selectedItem.key}-thumb-${idx}`}
                      onClick={() => setCurrentImageIndex(idx)}
                      aria-label={`Show image ${idx + 1} of ${selectedItem.images.length}`}
                      aria-current={idx === currentImageIndex ? "true" : undefined}
                      className={`h-12 w-12 shrink-0 snap-start overflow-hidden rounded-md border-2 transition-all sm:h-14 sm:w-14 ${
                        idx === currentImageIndex ? "border-amber-400" : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img.src}
                        srcSet={img.srcset}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                        sizes="48px"
                        width={48}
                        height={48}
                        draggable={false}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <DialogDescription className="sr-only">
                Browse {selectedItem.title} images. Use the previous and next buttons, swipe the image, or select a thumbnail.
              </DialogDescription>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
