
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { StarIcon } from 'lucide-react';

const testimonials = [
  {
    name: "Alex Chen",
    role: "Software Engineer",
    avatar: "/placeholder.svg",
    content: "This step-by-step approach helped me crack my technical interviews. I went from struggling to understand DSA concepts to solving problems with confidence.",
    stars: 5
  },
  {
    name: "Sarah Johnson",
    role: "CS Student",
    avatar: "/placeholder.svg",
    content: "The structured methodology made algorithm learning so much more approachable. I love how each concept builds on the previous one.",
    stars: 5
  },
  {
    name: "Michael Torres",
    role: "Web Developer",
    avatar: "/placeholder.svg",
    content: "Finally a platform that explains algorithms in a way that makes sense! The pattern recognition techniques have been invaluable.",
    stars: 4
  },
  {
    name: "Priya Sharma",
    role: "Mobile Developer",
    avatar: "/placeholder.svg",
    content: "The way complex concepts are broken down into manageable steps made all the difference in my learning journey. Highly recommended!",
    stars: 5
  }
];

const TestimonialCarousel = () => {
  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h3 className="text-blue-600 font-medium mb-2">Success Stories</h3>
          <h2 className="text-3xl font-bold mb-4">What Our Users Say</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our structured approach has helped thousands of learners master algorithms and data structures
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/1 lg:basis-3/4 pl-4">
                  <Card className="border border-gray-200 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12 border border-gray-200">
                          <img src={testimonial.avatar} alt={testimonial.name} />
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {[...Array(5)].map((_, i) => (
                              <StarIcon 
                                key={i} 
                                className={`h-4 w-4 ${i < testimonial.stars ? 'text-yellow-400' : 'text-gray-300'}`} 
                                fill={i < testimonial.stars ? 'currentColor' : 'none'} 
                              />
                            ))}
                          </div>
                          <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                          <p className="text-sm text-gray-500 mb-3">{testimonial.role}</p>
                          <p className="text-gray-700 italic">"{testimonial.content}"</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center mt-4 gap-4">
              <CarouselPrevious className="relative inset-auto bg-white hover:bg-gray-100" />
              <CarouselNext className="relative inset-auto bg-white hover:bg-gray-100" />
            </div>
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCarousel;
