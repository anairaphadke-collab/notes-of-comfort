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
              At Notes of Comfort, we believe music has the power to brighten someone's day. Our
              mission is to bring free live performances by student musicians to hospitals, senior
              living communities, rehabilitation centers, and other healthcare facilities. Through
              music, we hope to create moments of comfort and connection for every listener.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <div className="flex flex-col sm:flex-row gap-8 items-start">
              <div className="w-full sm:w-56 aspect-[4/5] sm:aspect-square shrink-0 rounded-3xl overflow-hidden shadow-md bg-primary/10 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-20 h-20 text-primary/40"
                  aria-hidden="true"
                >
                  <path
                    d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M4 20.5c0-3.6 3.58-6.5 8-6.5s8 2.9 8 6.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="flex-1 min-w-0">
                <div className="inline-block bg-primary/15 rounded-3xl px-6 py-4 mb-6">
                  <h2 className="font-serif text-2xl md:text-3xl text-primary leading-tight">
                    Anaira Phadke
                  </h2>
                  <p className="font-sans font-medium text-sm md:text-base text-primary/80 tracking-wide mt-1">
                    Founder and President
                  </p>
                </div>
                <p className="font-sans font-light text-slate-700 text-lg leading-relaxed">
                  Anaira Phadke is a sophomore at Presentation High School in San Jose, California.
                  She has studied piano for over ten years and has been recognized through regional
                  and national competitions, including an invitation to perform at Carnegie Hall.
                  Inspired by the impact live music had on patients and seniors during her
                  volunteer performances at healthcare facilities across the Bay Area, she founded
                  Notes of Comfort to bring together student musicians dedicated to sharing their
                  talents with their communities.
                </p>
              </div>
            </div>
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
