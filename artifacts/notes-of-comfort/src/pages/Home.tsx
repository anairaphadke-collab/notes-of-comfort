import { motion } from 'framer-motion';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FormModal from '@/components/FormModal';
import { DialogTrigger } from '@/components/ui/dialog';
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

const locations = [
  {
    img: 'loc1.png',
    alt: 'El Camino Health Hospital',
    name: 'El Camino Health Hospital',
    desc: 'Bright common rooms filled with familiar melodies and joyful community gathering.',
  },
  {
    img: 'loc2.png',
    alt: 'Hearts & Minds Activity Center',
    name: 'Hearts & Minds Activity Center',
    desc: 'Cozy, warm spaces where music unlocks cherished memories and sparks engagement.',
  },
  {
    img: 'loc3.png',
    alt: 'BridgePoint at Los Altos',
    name: 'BridgePoint at Los Altos',
    desc: 'Elegant dining rooms and common halls set up perfectly for afternoon recitals.',
  },
];

const instruments = [
  {
    img: 'inst1.png',
    alt: 'Grand Piano',
    name: 'Grand Piano',
    desc: 'The majestic anchor of our performances, bringing sweeping resonance to any community space.',
  },
  {
    img: 'inst2.png',
    alt: 'Violin',
    name: 'Violin',
    desc: 'Intimate, expressive strings that deliver soaring melodies straight to the heart.',
  },
  {
    img: 'flute.png',
    alt: 'Flute',
    name: 'Flute',
    desc: 'Bright, airy, and uplifting woodwind tones that bring light and joy to every room.',
  },
];

export default function Home() {
  return (
    <div className="w-full overflow-hidden bg-background text-foreground">
      <Nav variant="transparent" />

      {/* Hero */}
      <section className="relative w-full h-[100dvh] flex items-end bg-black">
        <div className="absolute inset-0 z-0">
          <img
            alt="A grand piano on stage"
            className="w-full h-full object-cover object-center"
            src={`${BASE}images/hero-piano.jpg`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-black/80" />
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-24 md:pb-36">
          <motion.div
            className="max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="font-sans font-light text-white/70 text-sm normal-case tracking-[0.2em] mb-5">
              Free live performances · Student musicians · Senior communities
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-[1.08] mb-6">
              Music That
              <br />
              Comforts
            </h1>
            <p className="text-base md:text-lg font-sans font-light text-white/80 mb-10 leading-relaxed max-w-[52ch]">
              Student musicians bring soothing, live instrumental concerts to seniors in care
              communities — easing stress, reviving memories, and creating moments of genuine
              warmth.
            </p>
            <div className="flex flex-wrap gap-4">
              <FormModal
                formType="volunteer"
                title="Volunteer With Us"
                description="Tell us a bit about yourself and we'll follow up about upcoming performance opportunities."
                submitLabel="Submit Application"
                trigger={
                  <DialogTrigger asChild>
                    <button className="bg-white text-slate-900 px-9 py-4 rounded-xl font-sans font-semibold normal-case tracking-widest text-sm shadow-lg hover:bg-white/95 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
                      Volunteer With Us
                    </button>
                  </DialogTrigger>
                }
              />
              <FormModal
                formType="book-performance"
                title="Book a Free Performance"
                description="Share a few details about your community and we'll reach out to schedule a recital."
                submitLabel="Request Performance"
                trigger={
                  <DialogTrigger asChild>
                    <button className="bg-white text-slate-900 px-9 py-4 rounded-xl font-sans font-semibold normal-case tracking-widest text-sm shadow-lg hover:bg-white/95 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
                      Book a Free Performance
                    </button>
                  </DialogTrigger>
                }
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Where We Perform */}
      <section id="locations" className="py-24 md:py-32 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-serif text-primary mb-16 text-center"
            {...fadeUp}
          >
            Where We Perform
          </motion.h2>
          <motion.div {...fadeUp}>
            <Carousel opts={{ align: 'start', loop: true }} className="px-2 md:px-12">
              <CarouselContent>
                {locations.map((loc) => (
                  <CarouselItem key={loc.name} className="md:basis-1/2 lg:basis-1/3">
                    <div className="group bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-full">
                      <div className="overflow-hidden aspect-[4/3] flex-shrink-0">
                        <img
                          alt={loc.alt}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          src={`${BASE}images/${loc.img}`}
                        />
                      </div>
                      <div className="flex flex-col flex-1 px-6 pb-8 pt-6 text-center md:text-left">
                        <h3 className="font-serif text-2xl text-primary mb-3">{loc.name}</h3>
                        <p className="font-sans font-light text-slate-600 leading-relaxed text-base">
                          {loc.desc}
                        </p>
                      </div>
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
      </section>

      {/* Our Instruments */}
      <section className="py-24 md:py-32 px-6 bg-primary">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-serif text-white text-center mb-10"
            {...fadeUp}
          >
            Our Instruments
          </motion.h2>
          <motion.div {...fadeUp}>
            <Carousel opts={{ align: 'start', loop: true }} className="px-2 md:px-12">
              <CarouselContent>
                {instruments.map((inst) => (
                  <CarouselItem key={inst.name} className="md:basis-1/3">
                    <div className="flex flex-col items-center text-center">
                      <div className="w-72 h-72 rounded-full overflow-hidden mx-auto mb-7 aspect-square ring-2 ring-white/20 flex-shrink-0">
                        <img
                          alt={inst.alt}
                          className="w-full h-full object-cover object-center"
                          src={`${BASE}images/${inst.img}`}
                        />
                      </div>
                      <h3 className="font-serif text-2xl md:text-3xl text-white mb-3">
                        {inst.name}
                      </h3>
                      <p className="font-sans font-light text-slate-200 leading-relaxed max-w-xs mx-auto">
                        {inst.desc}
                      </p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-center gap-4 mt-8">
                <CarouselPrevious className="static translate-y-0 text-white border-white/40 bg-transparent hover:bg-white/10 hover:text-white" />
                <CarouselNext className="static translate-y-0 text-white border-white/40 bg-transparent hover:bg-white/10 hover:text-white" />
              </div>
            </Carousel>
          </motion.div>
        </div>
      </section>

      {/* Perform With Us */}
      <section id="join" className="py-24 md:py-32 px-4 bg-background">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <motion.div className="flex flex-col rounded-2xl p-8 md:p-10 bg-primary" {...fadeUp}>
            <div className="mb-6">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <path
                  d="M14 26V10l16-3v16"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="10" cy="26" r="4" stroke="white" strokeWidth="2" fill="none" />
                <circle cx="26" cy="23" r="4" stroke="white" strokeWidth="2" fill="none" />
              </svg>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">Perform With Us</h2>
            <p className="font-sans font-light text-slate-300 text-lg leading-relaxed mb-10 flex-1">
              Share your gift. We welcome dedicated student musicians to volunteer their time and
              talent for those who need it most.
            </p>
            <button className="inline-block px-8 py-3.5 rounded-xl font-semibold tracking-wide normal-case text-sm transition duration-200 transform hover:-translate-y-0.5 hover:shadow-lg text-center bg-white text-slate-800">
              Apply to Perform
            </button>
          </motion.div>
          <motion.div
            className="flex flex-col bg-white shadow-xl rounded-2xl p-8 md:p-10 border border-slate-100"
            {...fadeUp}
          >
            <div className="mb-6">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <rect x="4" y="14" width="28" height="18" rx="1" stroke="#3B6283" strokeWidth="2" fill="none" />
                <path
                  d="M4 14L18 4L32 14"
                  stroke="#3B6283"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="13" y="22" width="5" height="10" rx="0.5" stroke="#3B6283" strokeWidth="1.5" fill="none" />
                <rect x="20" y="18" width="6" height="6" rx="0.5" stroke="#3B6283" strokeWidth="1.5" fill="none" />
                <rect x="10" y="18" width="6" height="6" rx="0.5" stroke="#3B6283" strokeWidth="1.5" fill="none" />
              </svg>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-slate-800 mb-4">Host a Performance</h2>
            <p className="font-sans font-light text-slate-600 text-lg leading-relaxed mb-10 flex-1">
              Bring live music to your community. Partner with us to schedule regular recitals at
              your senior living facility.
            </p>
            <button className="inline-block px-8 py-3.5 rounded-xl font-semibold tracking-wide normal-case text-sm transition duration-200 transform hover:-translate-y-0.5 hover:shadow-lg text-center text-white bg-primary">
              Partner With Us
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
