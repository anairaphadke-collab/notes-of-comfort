import { motion } from 'framer-motion';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from '@/components/ui/carousel';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' as const },
};

const testimonials = [
  {
    quote: 'Fabulous talent for someone so young, Anaira! Amazing.',
  },
  {
    quote: 'My kids loved your music, Aniara.',
  },
  {
    quote: 'Melodious tunes, pianist is always smiling — keep it up!!',
  },
  {
    quote: 'Very graceful and passionate in their performances!',
  },
];

export default function Testimonials() {
  return (
    <div className="w-full min-h-screen bg-background text-foreground">
      <Nav variant="solid" />
      <main className="pt-32 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-serif text-primary mb-4 text-center"
          >
            Notes from Our Audience
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center font-sans font-light text-slate-500 text-base mb-16 max-w-[50ch] mx-auto"
          >
            Words from the people our music reaches.
          </motion.p>
          <motion.div {...fadeUp}>
            <Carousel opts={{ align: 'start', loop: true }} className="px-2 md:px-12">
              <CarouselContent>
                {testimonials.map((t) => (
                  <CarouselItem key={t.quote} className="md:basis-1/2 lg:basis-1/3">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex items-center justify-center p-8 min-h-[200px] h-full">
                      <p className="font-serif text-xl md:text-2xl text-primary text-center leading-relaxed">
                        “{t.quote}”
                      </p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-center gap-4 mt-8">
                <CarouselPrevious className="static translate-y-0 text-primary" />
                <CarouselNext className="static translate-y-0 text-primary" />
              </div>
            </Carousel>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
