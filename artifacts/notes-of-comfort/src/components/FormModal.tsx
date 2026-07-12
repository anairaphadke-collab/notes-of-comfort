import { useState, type FormEvent, type ReactNode } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { useSubmitForm } from '@workspace/api-client-react';

type FormType = 'volunteer' | 'book-performance' | 'contact';

interface FormModalProps {
  formType: FormType;
  title: string;
  description: string;
  submitLabel: string;
  trigger: ReactNode;
}

export default function FormModal({
  formType,
  title,
  description,
  submitLabel,
  trigger,
}: FormModalProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const { mutate, isPending } = useSubmitForm();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '');
    const email = String(formData.get('email') ?? '');
    const phone = String(formData.get('phone') ?? '');
    const message = String(formData.get('message') ?? '');

    mutate(
      { data: { formType, name, email, phone, message } },
      {
        onSuccess: () => {
          toast({
            title: 'Message sent',
            description: "Thanks for reaching out — we'll get back to you soon.",
          });
          form.reset();
          setOpen(false);
        },
        onError: () => {
          toast({
            title: 'Something went wrong',
            description: 'Please try again in a moment, or email us directly.',
            variant: 'destructive',
          });
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {trigger}
      <DialogContent className="bg-background">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-primary">{title}</DialogTitle>
          <DialogDescription className="font-sans font-light">{description}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5 pt-2">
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
              Phone (optional)
            </label>
            <input
              name="phone"
              type="tel"
              placeholder="(555) 123-4567"
              className="w-full border border-slate-200 rounded-xl px-4 py-3 font-sans text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition placeholder:text-slate-300"
            />
          </div>
          <div>
            <label className="block font-sans text-xs font-semibold tracking-widest normal-case text-slate-400 mb-1.5">
              Message
            </label>
            <textarea
              name="message"
              rows={4}
              placeholder="Tell us a bit more..."
              className="w-full border border-slate-200 rounded-xl px-4 py-3 font-sans text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition placeholder:text-slate-300 resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="w-full py-4 rounded-xl font-sans font-semibold text-sm text-white tracking-wide transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 shadow-md disabled:opacity-60 disabled:cursor-not-allowed bg-primary"
          >
            {isPending ? 'Sending…' : submitLabel}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
