import React, { useState } from "react";
import { Search, MapPin, X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface HeroSectionProps {
  backgroundImage?: string;
  title?: string;
  subtitle?: string;
}

const HeroSection = ({
  backgroundImage = "https://images.unsplash.com/photo-1682687982107-14492010e05e?w=1400&q=80",
  title = "Discover Your Next Adventure",
  subtitle = "Explore the world with our premium travel experiences",
}: HeroSectionProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  // Mock destinations for search functionality
  const mockDestinations = [
    "Paris, France",
    "Tokyo, Japan",
    "New York, USA",
    "Bali, Indonesia",
    "Rome, Italy",
    "Sydney, Australia",
    "Dubai, UAE",
    "London, UK",
    "Barcelona, Spain",
    "Santorini, Greece",
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);

    if (searchQuery.trim() === "") {
      setError("Please enter a destination");
      setSearchResults([]);
      return;
    }

    // Filter destinations based on search query
    const results = mockDestinations.filter((destination) =>
      destination.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    if (results.length === 0) {
      setError("No destinations found. Try another search.");
      setSearchResults([]);
    } else {
      setError("");
      setSearchResults(results);
    }
  };

  const handleSelectDestination = (destination: string) => {
    setSearchQuery(destination);
    setSearchResults([]);
    setIsSearching(false);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setError("");
    setIsSearching(false);
  };

  return (
    <div className="relative w-full h-[600px] bg-gray-900 overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
          {title}
        </h1>
        <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-3xl">
          {subtitle}
        </p>

        {/* Search Form */}
        <div className="w-full max-w-2xl mx-auto relative">
          <form onSubmit={handleSearch} className="relative">
            <div className="flex items-center relative">
              <div className="absolute left-3 text-gray-400">
                <MapPin size={20} />
              </div>
              <Input
                type="text"
                placeholder="Where would you like to go?"
                className="pl-10 pr-12 py-6 text-lg w-full rounded-full bg-white/95 text-gray-800 placeholder:text-gray-500 border-none focus-visible:ring-2 focus-visible:ring-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="absolute right-16 text-gray-500 hover:text-gray-700"
                >
                  <X size={18} />
                </button>
              )}
              <Button
                type="submit"
                className="absolute right-1 rounded-full px-5 py-6 bg-primary hover:bg-primary/90"
              >
                <Search className="mr-2" size={18} />
                Search
              </Button>
            </div>
          </form>

          {/* Search Results */}
          {isSearching && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg overflow-hidden z-20">
              {error ? (
                <div className="p-4 text-red-500">{error}</div>
              ) : (
                <ul className="max-h-60 overflow-y-auto">
                  {searchResults.map((destination, index) => (
                    <li
                      key={index}
                      className="px-4 py-3 hover:bg-gray-100 cursor-pointer flex items-center"
                      onClick={() => handleSelectDestination(destination)}
                    >
                      <MapPin size={16} className="mr-2 text-primary" />
                      {destination}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Quick Categories */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          {["Popular", "Beach", "Mountain", "City", "Adventure"].map(
            (category) => (
              <Button
                key={category}
                variant="outline"
                className="bg-white/20 text-white border-white/30 hover:bg-white/30"
              >
                {category}
              </Button>
            ),
          )}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
