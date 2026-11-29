import { useState, type FormEvent } from 'react';
import { ArrowRight, Globe2, Mail, MapPin } from 'lucide-react';
import { api } from '../lib/api';

const topics = ['Articles and analysis', 'Podcasts and events', 'Books and excerpts'];
const purposes = [
  'Speaking invitation',
  'Media inquiry',
  'Communication consulting',
  'Workshop or training',
  'Books and publishing',
  'Other inquiry',
];

function InquiryForm({ join = false }: { join?: boolean }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === 'sending') return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name: string) => String(data.get(name) ?? '').trim();
    const interests = data.getAll('interests').join(', ');
    const description = join
      ? 'Join Our Planet request' + (interests ? '\nInterests: ' + interests : '')
      : `[Purpose: ${read('purpose')}]\n${read('message')}`;

    setState('sending');
    setError('');
    const result = await api.submitContact({
      firstName: read('firstName'),
      lastName: read('lastName'),
      phoneNumber: read('phoneNumber'),
      email: read('email'),
      description,
    });

    if (result.ok) {
      form.reset();
      setState('sent');
    } else {
      setError(result.message || 'Your request could not be sent. Please try again.');
      setState('error');
    }
  };

  const inputClass = join
    ? 'w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-400 outline-none focus:border-gold-light'
    : 'w-full rounded-xl border border-[#dfd7c5] bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-neutral-400 outline-none focus:border-gold';

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={join ? 'Join our Planet' : 'Contact Influencers Planet'}
      className={`rounded-3xl p-6 sm:p-8 ${
        join
          ? 'border border-white/15 bg-white/5 text-white backdrop-blur-md'
          : 'border border-[#eae4d7] bg-[#faf9f6] text-charcoal shadow-bento'
      }`}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-xs font-bold">
          First name
          <input name="firstName" autoComplete="given-name" required maxLength={100} className={inputClass} />
        </label>
        <label className="grid gap-1.5 text-xs font-bold">
          Last name
          <input name="lastName" autoComplete="family-name" required maxLength={100} className={inputClass} />
        </label>
        <label className="grid gap-1.5 text-xs font-bold">
          Email address
          <input name="email" type="email" autoComplete="email" required maxLength={254} className={inputClass} />
        </label>
        <label className="grid gap-1.5 text-xs font-bold">
          Phone number
          <input
            name="phoneNumber"
            type="tel"
            autoComplete="tel"
            pattern={String.raw`[+0-9][0-9 .\(\)\-]{4,31}`}
            placeholder="+20"
            required
            maxLength={32}
            className={inputClass}
          />
        </label>
      </div>

      {join ? (
        <fieldset className="mt-5">
          <legend className="text-xs font-bold text-gold-light">
            What would you like to hear about?
          </legend>
          <div className="mt-2.5 flex flex-wrap gap-3">
            {topics.map((topic) => (
              <label
                key={topic}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-neutral-200 hover:border-gold-light/50"
              >
                <input type="checkbox" name="interests" value={topic} className="accent-gold" />
                {topic}
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <div className="mt-4 space-y-4">
          <label className="grid gap-1.5 text-xs font-bold">
            Purpose of inquiry
            <select name="purpose" className={inputClass}>
              {purposes.map((purpose) => (
                <option key={purpose} value={purpose}>
                  {purpose}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1.5 text-xs font-bold">
            Your message
            <textarea name="message" required rows={4} maxLength={9700} className={inputClass} />
          </label>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === 'sending'}
          className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold transition-transform hover:-translate-y-0.5 disabled:opacity-60 ${
            join ? 'bg-gold-metallic text-charcoal shadow-gold-glow' : 'bg-charcoal text-white'
          }`}
        >
          {state === 'sending' ? 'Sending…' : join ? 'Join our Planet' : 'Send inquiry'}
          <ArrowRight size={14} />
        </button>

        <p
          role="status"
          className={`text-xs font-semibold ${
            state === 'sent'
              ? join
                ? 'text-emerald-300'
                : 'text-emerald-700'
              : state === 'error'
                ? join
                  ? 'text-rose-300'
                  : 'text-rose-700'
                : 'hidden'
          }`}
        >
          {state === 'sent'
            ? join
              ? 'Your request to join Influencers Planet has been received.'
              : 'Your inquiry has been received. Thank you.'
            : state === 'error'
              ? error
              : ''}
        </p>
      </div>
    </form>
  );
}

export function CommunitySections() {
  return (
    <>
      {/* JOIN OUR PLANET (Marqo-style Dark Rounded CTA Banner) */}
      <section id="join" className="bg-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-charcoal p-7 sm:p-12 lg:p-16 text-white shadow-2xl relative isolate">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-gold/25 blur-3xl -z-10"
          />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-metallic text-charcoal">
                <Globe2 size={24} />
              </span>
              <p className="mt-5 text-xs font-bold uppercase tracking-widest text-gold-light">
                Join our Planet
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
                Stay in the Orbit of Influence.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
                Receive new essays, book releases, podcast episodes, and event invitations directly
                from Dr. Germien Amer’s editorial desk.
              </p>
            </div>
            <div className="lg:col-span-7">
              <InquiryForm join />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT US */}
      <section id="contact" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-[#faf6eb] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-gold-ink">
              Contact us
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.035em] text-charcoal sm:text-5xl">
              Let’s Start a Conversation.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
              Get in touch for keynote speaking, media commentary, corporate communication
              consulting, training workshops, or book inquiries.
            </p>

            <dl className="mt-8 space-y-5 border-t border-[#eae4d7] pt-6">
              <div className="flex items-start gap-3.5">
                <Mail size={18} className="mt-0.5 shrink-0 text-gold-dark" />
                <div>
                  <dt className="text-sm font-bold text-charcoal">Media &amp; Speaking</dt>
                  <dd className="text-sm text-neutral-600">
                    <a href="mailto:contact@influencersplanet.com" className="hover:underline">
                      contact@influencersplanet.com
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Mail size={18} className="mt-0.5 shrink-0 text-gold-dark" />
                <div>
                  <dt className="text-sm font-bold text-charcoal">General &amp; Books</dt>
                  <dd className="text-sm text-neutral-600">
                    <a href="mailto:info@influencersplanet.com" className="hover:underline">
                      info@influencersplanet.com
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold-dark" />
                <div>
                  <dt className="text-sm font-bold text-charcoal">Based in Cairo</dt>
                  <dd className="text-sm text-neutral-600">Available in Arabic and English</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
