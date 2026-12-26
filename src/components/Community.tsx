import { useState, type FormEvent } from 'react';
import { Globe2, Mail, MapPin } from 'lucide-react';
import { api } from '../lib/api';

const topics = ['Articles and analysis', 'Podcasts and events', 'Books and excerpts'];
const purposes = ['Speaking invitation', 'Media inquiry', 'Communication consulting', 'Workshop or training', 'Books and publishing', 'Other inquiry'];

function CommunityForm({ join = false }: { join?: boolean }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name: string) => String(data.get(name) ?? '').trim();
    const interests = data.getAll('interests').join(', ');
    const description = join
      ? 'Join Influencer Planet request' + (interests ? '\nInterests: ' + interests : '')
      : '[Purpose: ' + read('purpose') + ']\n' + read('message');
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

  return (
    <form className="community-form" onSubmit={submit} aria-label={join ? 'Join Influencer Planet' : 'Contact Influencer Planet'}>
      <div className="form-fields">
        <label>First name<input name="firstName" autoComplete="given-name" required maxLength={100} /></label>
        <label>Last name<input name="lastName" autoComplete="family-name" required maxLength={100} /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label>Phone number<input name="phoneNumber" type="tel" autoComplete="tel" pattern={String.raw`[+0-9][0-9 .\(\)\-]{4,31}`} placeholder="+20" required maxLength={32} /></label>
      </div>
      {join ? (
        <fieldset className="form-topics"><legend>What would you like to hear about?</legend>
          {topics.map(topic => <label key={topic}><input type="checkbox" name="interests" value={topic} />{topic}</label>)}
        </fieldset>
      ) : (
        <>
          <label>Purpose of inquiry<select name="purpose">{purposes.map(purpose => <option key={purpose}>{purpose}</option>)}</select></label>
          <label>Your message<textarea name="message" required rows={4} maxLength={9700} /></label>
        </>
      )}
      <button className={join ? 'action action-gold' : 'action'} type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : join ? 'Send join request' : 'Send inquiry'}</button>
      <p className={'form-status ' + state} role="status">{state === 'sent' ? (join ? 'Your request to join has been received.' : 'Your inquiry has been received.') : state === 'error' ? error : ''}</p>
    </form>
  );
}

export function Community() {
  return (
    <>
      <section className="wrap section-space" id="join">
        <div className="join-panel">
          <div className="join-copy">
            <Globe2 size={34} strokeWidth={1.4} aria-hidden="true" />
            <p className="section-label">Join Influencer Planet</p>
            <h2>Stay in the conversation.</h2>
            <p>Tell us what you’d like to hear about, from new articles and podcast conversations to events and books.</p>
          </div>
          <CommunityForm join />
        </div>
      </section>
      <section className="wrap section-space contact-grid" id="contact">
        <div>
          <p className="section-label">Contact us</p>
          <h2>Let’s talk.</h2>
          <p className="section-intro">Get in touch about speaking, interviews, workshops, publishing or collaborations.</p>
          <dl className="contact-links">
            <div><Mail size={19} aria-hidden="true" /><div><dt>Media and speaking</dt><dd><a href="mailto:info@influencer-planet.com">info@influencer-planet.com</a></dd></div></div>
            <div><Mail size={19} aria-hidden="true" /><div><dt>General inquiries</dt><dd><a href="mailto:info@influencer-planet.com">info@influencer-planet.com</a></dd></div></div>
            <div><MapPin size={19} aria-hidden="true" /><div><dt>Based in Cairo</dt><dd>Available in Arabic and English</dd></div></div>
          </dl>
        </div>
        <CommunityForm />
      </section>
    </>
  );
}
