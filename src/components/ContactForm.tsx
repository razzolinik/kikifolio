import { FormEvent, useState } from 'react';
import { Send } from 'lucide-react';
import { site } from '@/data/site';
import Glass from './Glass';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const emptyForm = { name: '', email: '', message: '', 'bot-field': '' };

const fieldClass =
  'w-full px-4 py-3 rounded-xl bg-cream/80 border border-charcoal/45 ' +
  'focus:outline-none focus-visible:border-rose-ink focus-visible:ring-2 focus-visible:ring-rose-ink transition-colors';

/**
 * Sends to Netlify Forms. Netlify only detects forms present in the built HTML,
 * so index.html holds a hidden copy: keep field names in sync between the two.
 */
const ContactForm = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState<Status>('idle');

  const update = (field: keyof typeof emptyForm) => (e: { target: { value: string } }) =>
    setFormData((current) => ({ ...current, [field]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'contact', ...formData }).toString(),
      });
      if (!response.ok) throw new Error(`Form submission failed: ${response.status}`);
      setFormData(emptyForm);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="flex flex-col items-start gap-6"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Leave this field empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" value={formData['bot-field']} onChange={update('bot-field')} />
        </label>
      </p>

      <div className="w-full">
        <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
        <input id="name" name="name" type="text" autoComplete="name" required
          value={formData.name} onChange={update('name')} className={fieldClass} />
      </div>
      <div className="w-full">
        <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required
          value={formData.email} onChange={update('email')} className={fieldClass} />
      </div>
      <div className="w-full">
        <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
        <textarea id="message" name="message" rows={5} required
          value={formData.message} onChange={update('message')} className={`${fieldClass} resize-y`} />
      </div>

      <Glass as="button" dark type="submit" disabled={status === 'sending'} className="btn-glass w-full disabled:opacity-60 sm:w-auto">
        {status === 'sending' ? 'Sending…' : 'Send message'}
        <Send size={18} aria-hidden="true" />
      </Glass>

      <div aria-live="polite" className="w-full empty:hidden">
        {status === 'sent' && (
          <p className="rounded-xl border border-rose-ink/50 bg-cream/70 px-4 py-3 text-sm">
            Message sent. I'll reply to the email you left.
          </p>
        )}
        {status === 'error' && (
          <p className="rounded-xl border border-dashed border-rose-ink bg-cream/70 px-4 py-3 text-sm">
            The message couldn't be sent. Please write to me at{' '}
            <a href={`mailto:${site.email}`} className="text-link">{site.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
};

export default ContactForm;
