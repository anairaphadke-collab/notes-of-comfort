import { motion } from 'framer-motion';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FormModal from '@/components/FormModal';
import { DialogTrigger } from '@/components/ui/dialog';
import ScrollingGallery from '@/components/ScrollingGallery';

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
    img: 'trumpet.png',
    alt: 'Trumpet',
    name: 'Trumpet',
    desc: 'Warm, radiant brass tones that bring bold energy and cheer to every performance.',
  },
  {
    img: 'flute.png',
    alt: 'Flute',
    name: 'Flute',
    desc: 'Bright, airy, and uplifting woodwind tones that bring light and joy to every room.',
  },
  {
    img: 'clarinet.png',
    alt: 'Clarinet',
    name: 'Clarinet',
    desc: 'Rich, mellow woodwind tones that add warmth and gentle expression to every piece.',
  },
  {
    img: 'viola.png',
    alt: 'Viola',
    name: 'Viola',
    desc: 'Deep, velvety strings that add warmth and rich harmony beneath every melody.',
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
            src={`${BASE}images/hero-piano.png`}
          />
          <div className="absolute inset-0 bg-black/25" />
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-24 md:pb-36">
          <motion.div
            className="max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-[1.08] mb-6">
              Music That
              <br />
              Comforts
            </h1>
            <p className="text-base md:text-lg font-sans font-light text-white/80 mb-10 leading-relaxed max-w-[52ch]">
              Student musicians volunteer their time to bring soothing, live instrumental
              performances directly to local hospitals, rehabilitation centers, senior homes, and
              other healthcare facilities.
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
      <section id="locations" className="py-24 md:py-32 bg-background overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2
            className="text-4xl md:text-5xl font-serif text-primary mb-16 text-center"
            {...fadeUp}
          >
            Where We Perform
          </motion.h2>
        </div>
        <motion.div {...fadeUp}>
          <ScrollingGallery
            items={locations}
            itemKey={(loc) => loc.name}
            speed={34}
            controlVariant="light"
            renderItem={(loc) => (
              <div className="group relative w-72 md:w-80 rounded-lg shadow-md overflow-hidden aspect-[4/3]">
                <img
                  alt={loc.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  src={`${BASE}images/${loc.img}`}
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-serif text-xl text-white">{loc.name}</h3>
                </div>
              </div>
            )}
          />
        </motion.div>
      </section>

      {/* Our Instruments */}
      <section className="py-24 md:py-32 bg-primary overflow-hidden">
        <div className="max-w-5xl mx-auto px-6">
          <motion.h2
            className="text-4xl md:text-5xl font-serif text-white text-center mb-16"
            {...fadeUp}
          >
            Our Instruments
          </motion.h2>
        </div>
        <motion.div {...fadeUp}>
          <ScrollingGallery
            items={instruments}
            itemKey={(inst) => inst.name}
            speed={28}
            controlVariant="dark"
            renderItem={(inst) => (
              <div className="group flex flex-col items-center text-center w-56 md:w-64">
                <div className="w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden mb-5 ring-2 ring-white/20">
                  <img
                    alt={inst.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    src={`${BASE}images/${inst.img}`}
                    draggable={false}
                  />
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-white">{inst.name}</h3>
              </div>
            )}
          />
        </motion.div>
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
