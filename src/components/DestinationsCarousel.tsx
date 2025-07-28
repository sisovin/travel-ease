import React, { useState } from "react";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

interface Destination {
  id: string;
  title: string;
  image: string;
  description: string;
  rating: number;
  price: number;
  location: string;
  tags: string[];
}

interface BookingWidgetProps {
  destination: Destination;
  onClose: () => void;
}

// Placeholder BookingWidget component until the actual one is implemented
const BookingWidgetPlaceholder = ({
  destination,
  onClose,
}: BookingWidgetProps) => {
  return (
    <div className="p-6 bg-background">
      <h2 className="text-2xl font-bold mb-4">Book {destination.title}</h2>
      <p className="mb-4">Complete your booking for {destination.location}</p>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Travel Dates</label>
          <input
            type="text"
            placeholder="Select dates"
            className="w-full p-2 border rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Travelers</label>
          <input
            type="number"
            defaultValue={2}
            min={1}
            className="w-full p-2 border rounded-md"
          />
        </div>
        <div className="pt-4 border-t">
          <div className="flex justify-between mb-2">
            <span>Base price</span>
            <span>${destination.price}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Taxes & fees</span>
            <span>${Math.round(destination.price * 0.15)}</span>
          </div>
          <div className="flex justify-between font-bold">
            <span>Total</span>
            <span>
              ${destination.price + Math.round(destination.price * 0.15)}
            </span>
          </div>
        </div>
        <div className="flex gap-2 justify-end mt-6">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button>Confirm Booking</Button>
        </div>
      </div>
    </div>
  );
};

interface DestinationsCarouselProps {
  destinations?: Destination[];
}

const DestinationsCarousel = ({
  destinations = defaultDestinations,
}: DestinationsCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const visibleDestinations = destinations.slice(activeIndex, activeIndex + 3);

  const handleNext = () => {
    if (activeIndex + 3 < destinations.length) {
      setActiveIndex(activeIndex + 1);
    }
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    }
  };

  const handleBookNow = (destination: Destination) => {
    setSelectedDestination(destination);
    setIsBookingOpen(true);
  };

  return (
    <div className="w-full py-12 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold">Popular Destinations</h2>
            <p className="text-muted-foreground mt-2">
              Explore our most sought-after travel experiences
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrev}
              disabled={activeIndex === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleNext}
              disabled={activeIndex + 3 >= destinations.length}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleDestinations.map((destination) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-lg">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/70 text-white px-2 py-1 rounded-md">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span>{destination.rating.toFixed(1)}</span>
                  </div>
                </div>
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold">
                      {destination.title}
                    </h3>
                    <p className="text-primary font-bold">
                      ${destination.price}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {destination.location}
                  </p>
                  <p className="text-sm mb-4 line-clamp-2">
                    {destination.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {destination.tags.map((tag, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Dialog
                    open={
                      isBookingOpen &&
                      selectedDestination?.id === destination.id
                    }
                    onOpenChange={setIsBookingOpen}
                  >
                    <DialogTrigger asChild>
                      <Button
                        className="w-full"
                        onClick={() => handleBookNow(destination)}
                      >
                        Quick Book
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[450px] p-0">
                      {selectedDestination && (
                        <BookingWidgetPlaceholder
                          destination={selectedDestination}
                          onClose={() => setIsBookingOpen(false)}
                        />
                      )}
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Default destinations data for preview
const defaultDestinations: Destination[] = [
  {
    id: "1",
    title: "Santorini Sunset",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
    description:
      "Experience the breathtaking sunsets and white-washed buildings of this iconic Greek island.",
    rating: 4.8,
    price: 1299,
    location: "Santorini, Greece",
    tags: ["Beach", "Romantic", "Island"],
  },
  {
    id: "2",
    title: "Tokyo Neon Nights",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    description:
      "Immerse yourself in the vibrant, futuristic cityscape of Tokyo with its neon lights and rich culture.",
    rating: 4.7,
    price: 1499,
    location: "Tokyo, Japan",
    tags: ["Urban", "Nightlife", "Cultural"],
  },
  {
    id: "3",
    title: "Bali Retreat",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    description:
      "Find peace and tranquility in the lush landscapes and spiritual temples of Bali.",
    rating: 4.9,
    price: 1099,
    location: "Bali, Indonesia",
    tags: ["Wellness", "Nature", "Spiritual"],
  },
  {
    id: "4",
    title: "Swiss Alps Adventure",
    image:
      "https://images.unsplash.com/photo-1491555103944-7c647fd857e6?w=800&q=80",
    description:
      "Conquer the majestic Swiss Alps with skiing, hiking, and breathtaking mountain views.",
    rating: 4.6,
    price: 1899,
    location: "Swiss Alps, Switzerland",
    tags: ["Adventure", "Mountains", "Winter"],
  },
  {
    id: "5",
    title: "Maldives Paradise",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    description:
      "Escape to crystal clear waters and overwater bungalows in this tropical paradise.",
    rating: 5.0,
    price: 2499,
    location: "Maldives",
    tags: ["Luxury", "Beach", "Honeymoon"],
  },
  {
    id: "6",
    title: "New York City Escape",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    description:
      "Experience the energy of the city that never sleeps with its iconic skyline and diverse culture.",
    rating: 4.5,
    price: 1299,
    location: "New York, USA",
    tags: ["Urban", "Shopping", "Nightlife"],
  },
];

export default DestinationsCarousel;
