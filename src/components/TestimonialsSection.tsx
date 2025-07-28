import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Star } from "lucide-react";

interface TestimonialProps {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  location: string;
}

interface TestimonialsSectionProps {
  testimonials?: TestimonialProps[];
  overallRating?: number;
  totalReviews?: number;
}

const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ 
  testimonials = [
    {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      rating: 5,
      text: 'The trip to Bali was absolutely magical! The accommodations were luxurious, and the tour guides were incredibly knowledgeable. I will definitely book with this company again!',
      location: 'New York, USA'
    },
    {
      id: '2',
      name: 'Michael Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael',
      rating: 4,
      text: 'Our family vacation to Greece was well-organized and stress-free. The only reason I'm not giving 5 stars is because one of our tours was rescheduled, but the company handled it professionally.',
      location: 'Toronto, Canada'
    },
    {
      id: '3',
      name: 'Elena Rodriguez',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=elena',
      rating: 5,
      text: 'The safari experience in Kenya exceeded all my expectations! The attention to detail and personalized service made this the trip of a lifetime.',
      location: 'Madrid, Spain'
    },
    {
      id: '4',
      name: 'James Wilson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=james',
      rating: 5,
      text: 'The food tour in Tokyo was incredible! Every restaurant we visited was authentic and the guide knew all the hidden gems. Highly recommend!',
      location: 'London, UK'
    },
    {
      id: '5',
      name: 'Priya Patel',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya',
      rating: 4,
      text: 'Beautiful destinations and excellent service. The booking process was smooth and the customer support team was always available to answer questions.',
      location: 'Mumbai, India'
    },
  ],
  overallRating = 4.7,
  totalReviews = 2453
}) => {
  return (
    <section className="py-16 px-4 bg-slate-50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Travelers Say</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Discover why thousands of travelers choose our services for their adventures around the world.</p>
          
          <div className="flex items-center justify-center mt-6 gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star 
                  key={star} 
                  className={`w-6 h-6 ${star <= Math.round(overallRating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                />
              ))}
            </div>
            <span className="font-bold text-xl">{overallRating}</span>
            <span className="text-slate-500">({totalReviews.toLocaleString()} reviews)</span>
          </div>
        </div>

        <Carousel className="w-full">
          <CarouselContent className="-ml-4">
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="h-full">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-center mb-4">
                      <Avatar className="h-12 w-12 mr-4">
                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold">{testimonial.name}</h4>
                        <p className="text-sm text-slate-500">{testimonial.location}</p>
                      </div>
                    </div>
                    
                    <div className="flex mb-3">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-4 h-4 ${star <= testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    
                    <p className="text-slate-600 flex-grow">"{testimonial.text}"</p>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center mt-8">
            <CarouselPrevious className="relative static mr-2" />
            <CarouselNext className="relative static ml-2" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
