import { motion } from 'framer-motion';
import { Link } from 'wouter';
import Nav from '@/components/Nav';

export default function About() {
  return (
    <div className="w-full min-h-screen bg-background text-foreground">
      <Nav variant="solid" />
      <main className="pt-32 pb-32 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-5xl md:text-6xl text-primary mb-16 leading-tight"
          >
            About Notes of Comfort
          </motion.h1>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-14"
          >
            <h2 className="font-serif text-2xl md:text-3xl text-primary mb-5">Our Mission</h2>
            <div className="w-10 h-px bg-primary/30 mb-7" />
            <p className="font-sans font-light text-slate-700 text-lg leading-relaxed">
              At Notes of Comfort, we believe that kindness can make a meaningful difference. Our
              mission is to bring comfort, encouragement, and connection to patients and seniors
              through music and handwritten notes. Whether through a familiar melody or a
              thoughtful message, we hope to brighten someone's day and remind them that they are
              seen, valued, and cared for.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <h2 className="font-serif text-2xl md:text-3xl text-primary mb-5">Meet the Founder</h2>
            <div className="w-10 h-px bg-primary/30 mb-7" />
            <p className="font-sans font-light text-slate-700 text-lg leading-relaxed">
              Anaira Phadke is a sophomore at Presentation High School in San Jose, California. She
              has studied piano for over ten years and has been recognized through several
              regional and national competitions, including an invitation to perform at Carnegie
              Hall. In 2024, she began volunteering through piano performances at Hearts & Minds
              Activity Center and later expanded her performances to multiple healthcare
              facilities, including senior living communities and hospitals, after seeing the
              positive impact music had on patients and residents. Those experiences led her to
              establish Notes of Comfort, bringing together music and handwritten messages to
              support patients and seniors.
            </p>
          </motion.section>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-sans font-semibold tracking-wide text-sm text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 shadow-md bg-primary"
            >
              ← Back to Home
            </Link>
            <button className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-sans font-semibold tracking-wide text-sm border border-primary/40 text-primary transition-all duration-200 hover:bg-primary/5 hover:-translate-y-0.5">
              Join Us
            </button>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
