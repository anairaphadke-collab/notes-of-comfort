import { useState } from 'react';
import { motion } from 'framer-motion';
import Nav from '@/components/Nav';
import { useToast } from '@/hooks/use-toast';

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      toast({
        title: 'Message sent',
        description: "Thanks for reaching out — we'll get back to you soon.",
      });
      e.currentTarget.reset();
    }, 600);
  };

  return (
    <div className="w-full min-h-screen bg-background text-foreground">
      <Nav variant="solid" />
      <main className="pt-32 pb-32 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-sans text-xs font-semibold tracking-[0.2em] normal-case text-primary/60 mb-4"
          >
            Get in touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-5xl md:text-6xl text-primary mb-6 leading-tight"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans font-light text-slate-600 text-lg leading-relaxed mb-12"
          >
            Have a question or want to learn more? Send us a message and we'll get back to you.
          </motion.p>
          <div className="w-16 h-px bg-primary/30 mb-12" />

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-7"
            onSubmit={handleSubmit}
          >
            <div>
              <label className="block font-sans text-xs font-semibold tracking-widest normal-case text-slate-400 mb-1.5">
                Your name
              </label>
              <input
                required
                name="name"
                type="text"
                placeholder="Jane Smith"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 font-sans text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition placeholder:text-slate-300"
              />
            </div>
            <div>
              <label className="block font-sans text-xs font-semibold tracking-widest normal-case text-slate-400 mb-1.5">
                Email address
              </label>
              <input
                required
                name="email"
                type="email"
                placeholder="jane@example.com"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 font-sans text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition placeholder:text-slate-300"
              />
            </div>
            <div>
              <label className="block font-sans text-xs font-semibold tracking-widest normal-case text-slate-400 mb-1.5">
                Message
              </label>
              <textarea
                required
                name="message"
                rows={6}
                placeholder="What would you like to know?"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 font-sans text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition placeholder:text-slate-300 resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-xl font-sans font-semibold text-sm text-white tracking-wide transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 shadow-md disabled:opacity-60 disabled:cursor-not-allowed bg-primary"
            >
              {submitting ? 'Sending…' : 'Send message'}
            </button>
          </motion.form>
        </div>
      </main>
    </div>
  );
}
