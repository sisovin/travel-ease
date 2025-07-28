import React, { useState } from "react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, MinusIcon, PlusIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface BookingWidgetProps {
  destination?: string;
  onConfirm?: (bookingDetails: BookingDetails) => void;
  onCancel?: () => void;
  isOpen?: boolean;
}

interface BookingDetails {
  destination: string;
  dateRange: { from: Date; to: Date } | undefined;
  travelers: number;
  accommodationType: string;
  transportType: string;
  mealPreference: string;
}

const BookingWidget: React.FC<BookingWidgetProps> = ({
  destination = "Paris, France",
  onConfirm = () => {},
  onCancel = () => {},
  isOpen = true,
}) => {
  const [dateRange, setDateRange] = useState<
    { from: Date; to: Date } | undefined
  >({
    from: new Date(),
    to: new Date(new Date().setDate(new Date().getDate() + 7)),
  });

  const [travelers, setTravelers] = useState(2);
  const [accommodationType, setAccommodationType] = useState("hotel");
  const [transportType, setTransportType] = useState("flight");
  const [mealPreference, setMealPreference] = useState("all-inclusive");

  // Calculate estimated price based on selections
  const calculatePrice = () => {
    if (!dateRange) return 0;

    const days = Math.ceil(
      (dateRange.to.getTime() - dateRange.from.getTime()) /
        (1000 * 60 * 60 * 24),
    );
    const basePrice = 150;
    const accommodationMultiplier =
      { hotel: 1.5, villa: 2.2, hostel: 0.8 }[accommodationType] || 1;
    const transportMultiplier =
      { flight: 1.8, train: 1.2, bus: 0.7, car: 1.0 }[transportType] || 1;
    const mealMultiplier =
      { "all-inclusive": 1.4, "breakfast-only": 1.1, "no-meals": 0.9 }[
        mealPreference
      ] || 1;

    return Math.round(
      basePrice *
        days *
        travelers *
        accommodationMultiplier *
        transportMultiplier *
        mealMultiplier,
    );
  };

  const handleConfirm = () => {
    if (!dateRange) return;

    const bookingDetails: BookingDetails = {
      destination,
      dateRange,
      travelers,
      accommodationType,
      transportType,
      mealPreference,
    };

    onConfirm(bookingDetails);
  };

  if (!isOpen) return null;

  return (
    <Card className="w-full max-w-md bg-white shadow-xl rounded-xl border-0">
      <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-xl">
        <CardTitle className="text-xl font-bold">Book Your Trip</CardTitle>
        <CardDescription className="text-blue-100">
          {destination}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-6 space-y-4">
        {/* Date Range Picker */}
        <div className="space-y-2">
          <Label htmlFor="date-range">Travel Dates</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                id="date-range"
                variant="outline"
                className="w-full justify-start text-left font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {dateRange?.from ? (
                  dateRange.to ? (
                    <>
                      {format(dateRange.from, "MMM dd, yyyy")} -{" "}
                      {format(dateRange.to, "MMM dd, yyyy")}
                    </>
                  ) : (
                    format(dateRange.from, "MMM dd, yyyy")
                  )
                ) : (
                  <span>Select dates</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="range"
                defaultMonth={dateRange?.from}
                selected={dateRange}
                onSelect={setDateRange}
                numberOfMonths={2}
                className="rounded-md border"
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Travelers */}
        <div className="space-y-2">
          <Label>Travelers</Label>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setTravelers(Math.max(1, travelers - 1))}
              className="h-8 w-8"
            >
              <MinusIcon className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center">{travelers}</span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setTravelers(Math.min(10, travelers + 1))}
              className="h-8 w-8"
            >
              <PlusIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Accommodation Type */}
        <div className="space-y-2">
          <Label htmlFor="accommodation">Accommodation</Label>
          <Select
            value={accommodationType}
            onValueChange={setAccommodationType}
          >
            <SelectTrigger id="accommodation">
              <SelectValue placeholder="Select accommodation" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hotel">Hotel</SelectItem>
              <SelectItem value="villa">Villa/Resort</SelectItem>
              <SelectItem value="hostel">Hostel</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Transport Type */}
        <div className="space-y-2">
          <Label htmlFor="transport">Transportation</Label>
          <Select value={transportType} onValueChange={setTransportType}>
            <SelectTrigger id="transport">
              <SelectValue placeholder="Select transport" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="flight">Flight</SelectItem>
              <SelectItem value="train">Train</SelectItem>
              <SelectItem value="bus">Bus</SelectItem>
              <SelectItem value="car">Rental Car</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Meal Preference */}
        <div className="space-y-2">
          <Label htmlFor="meals">Meal Plan</Label>
          <Select value={mealPreference} onValueChange={setMealPreference}>
            <SelectTrigger id="meals">
              <SelectValue placeholder="Select meal plan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-inclusive">All Inclusive</SelectItem>
              <SelectItem value="breakfast-only">Breakfast Only</SelectItem>
              <SelectItem value="no-meals">No Meals</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Price Estimate */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Estimated Price:</span>
            <span className="text-xl font-bold text-blue-700">
              ${calculatePrice()}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Final price may vary based on availability and additional services
          </p>
        </div>
      </CardContent>

      <CardFooter className="flex justify-between border-t p-4">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          onClick={handleConfirm}
          disabled={!dateRange}
          className={cn(
            "bg-gradient-to-r from-blue-600 to-purple-600 text-white",
            !dateRange && "opacity-50 cursor-not-allowed",
          )}
        >
          Confirm Booking
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BookingWidget;
