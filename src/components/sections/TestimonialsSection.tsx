import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: "Aayush brings a rare combination of operational precision and creative vision. His work on our website transformed our digital presence completely.",
    author: 'Cross Angle Interior',
    role: 'Management',
    company: 'Cross Angle Interior',
    rating: 5,
  },
  {
    id: '2',
    quote: "Working with Aayush on our Instagram presence has been transformative. He understands our brand voice and delivers content that truly resonates with our audience.",
    author: 'Pramm Realty',
    role: 'Client',
    company: 'Pramm Realty',
    rating: 5,
  },
  {
    id: '3',
    quote: "His attention to detail in payroll management saved us countless hours. The systems he implemented reduced our processing time by 90%.",
    author: 'SY Pharma',
    role: 'Finance Team',
    company: 'SY Pharma Machinery',
    rating: 5,
  },
  {
    id: '4',
    quote: "Aayush demonstrates exceptional dedication and a growth mindset. He approaches every task with professionalism and a commitment to excellence.",
    author: 'Previous Colleague',
    role: 'Team Lead',
    company: 'Professional Network',
    rating: 5,
  },
];

export function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const navigate = (direction: 'prev' | 'next') => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => {
      if (direction === 'prev') {
        return prev === 0 ? testimonials.length - 1 : prev - 1;
      }
      return (prev + 1) % testimonials.length;
    });
  };

  return (
    <section 
      id="testimonials"
      ref={ref} 
      className="section-padding bg-gradient-to-b from-background to-secondary/30 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          className="absolute top-20 -right-32 w-64 h-64 border border-primary/10 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-20 -left-32 w-80 h-80 border border-accent/10 rounded-full"
        />
      </div>

      <div className="container-custom relative">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <p className="text-primary font-medium mb-2">Testimonials</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            What People <span className="gradient-text">Say</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Words from clients and colleagues who've experienced working with me.
          </p>
        </ScrollReveal>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Main testimonial card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="bg-card border border-border rounded-3xl p-8 md:p-12 relative overflow-hidden"
            >
              {/* Quote icon */}
              <div className="absolute top-6 left-6 opacity-10">
                <Quote className="size-20 text-primary" />
              </div>

              {/* Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="relative z-10"
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-6 justify-center">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <Star className="size-5 text-yellow-500 fill-yellow-500" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-xl md:text-2xl text-center leading-relaxed mb-8">
                    "{testimonials[currentIndex].quote}"
                  </blockquote>

                  {/* Author */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold text-lg">
                      {testimonials[currentIndex].author.charAt(0)}
                    </div>
                    <div className="text-center">
                      <p className="font-semibold">{testimonials[currentIndex].author}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonials[currentIndex].role} • {testimonials[currentIndex].company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation buttons */}
              <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-4 pointer-events-none">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigate('prev')}
                  className="pointer-events-auto rounded-full bg-background/80 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  <ChevronLeft className="size-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigate('next')}
                  className="pointer-events-auto rounded-full bg-background/80 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  <ChevronRight className="size-5" />
                </Button>
              </div>
            </motion.div>

            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setCurrentIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-primary w-8' 
                      : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}