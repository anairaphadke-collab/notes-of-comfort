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

const BASE = import.meta.env.BASE_URL;

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' as const },
};

const testimonials = [
  {
    img: 'testimonial1.png',
    alt: 'Handwritten note: Fabulous talent for someone so young, Anaira! Amazing.',
  },
  {
    img: 'testimonial2.png',
    alt: 'Handwritten note: My kids loved your music, Aniara.',
  },
  {
    img: 'testimonial3.png',
    alt: 'Handwritten note: Melodious tunes, pianist is always smiling — keep it up!!',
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
            Handwritten words from the people our music reaches.
          </motion.p>
          <motion.div {...fadeUp}>
            <Carousel opts={{ align: 'start', loop: true }} className="px-2 md:px-12">
              <CarouselContent>
                {testimonials.map((t) => (
                  <CarouselItem key={t.img} className="md:basis-1/2 lg:basis-1/3">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex items-center justify-center p-6 min-h-[200px] h-full">
                      <img
                        alt={t.alt}
                        className="w-full h-auto object-contain max-h-52"
                        src={`${BASE}images/${t.img}`}
                      />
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
