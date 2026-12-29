import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowRight, Megaphone, X } from 'lucide-react';
import { api, type SiteAlertRecord } from '../lib/api';
import { useLanguage } from '../lib/language';
import type { Navigate } from './PageParts';

const DELAY_MS = 20_000;
const RETRY_MS = 2_000;
const CLOSE_MS = 300;
const SEEN_KEY = 'influencer-planet-alert';

const wasSeen = (alert: SiteAlertRecord) => {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) === alert.updatedOn;
  } catch {
    return false;
  }
};

/** A visitor who is reading a dialog or filling in a form is not interrupted. */
const isBusy = () => Boolean(document.querySelector('dialog[open]') || document.activeElement?.matches('input, textarea, select'));

/**
 * The one message set in the dashboard. It opens 20 seconds after the website
 * does, once per visit; saving the alert again shows it again.
 */
export function SiteAlert({ onNavigate }: { onNavigate: Navigate }) {
  const { t, lh } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [alert, setAlert] = useState<SiteAlertRecord | null>(null);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    let active = true;
    let timer = window.setTimeout(async () => {
      const current = await api.getSiteAlert();
      if (!current || wasSeen(current)) return;
      const open = () => {
        if (!active) return;
        if (isBusy()) timer = window.setTimeout(open, RETRY_MS);
        else setAlert(current);
      };
      open();
    }, DELAY_MS);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!alert || dialog.current?.open) return;
    dialog.current?.showModal();
    try {
      window.sessionStorage.setItem(SEEN_KEY, alert.updatedOn);
    } catch {
      // Ignore storage access errors
    }
  }, [alert]);

  if (!alert) return null;

  const dismiss = () => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(() => {
      // Closing a modal dialog returns the focus to where it was.
      dialog.current?.close();
      setAlert(null);
      setClosing(false);
    }, CLOSE_MS);
  };
  const follow = (event: MouseEvent<HTMLAnchorElement>) => {
    onNavigate(alert.buttonUrl!, event);
    dismiss();
  };
  const isExternal = !alert.buttonUrl?.startsWith('/');

  return (
    <dialog
      ref={dialog}
      className={`alert-dialog ${closing ? 'is-closing' : ''}`}
      aria-labelledby="site-alert-title"
      aria-describedby="site-alert-message"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => event.target === event.currentTarget && dismiss()}
    >
      <div className="alert-surface relative px-6 pb-9 pt-10 text-center sm:px-10">
        <button
          type="button"
          onClick={dismiss}
          aria-label={t('Close message', 'إغلاق الرسالة')}
          className="absolute end-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white hover:text-charcoal"
        >
          <X size={18} />
        </button>
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gold-metallic text-charcoal shadow-gold-glow">
          <Megaphone size={24} className="rtl:-scale-x-100" />
        </span>
        <h2 id="site-alert-title" className="mt-5 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl rtl:leading-[1.4]">
          {t(alert.titleEn, alert.titleAr)}
        </h2>
      </div>
      <div className="px-6 py-7 text-center sm:px-10 sm:py-8">
        <p id="site-alert-message" className="modal-scroll max-h-[40dvh] overflow-y-auto whitespace-pre-line text-base leading-relaxed text-neutral-700">
          {t(alert.messageEn, alert.messageAr)}
        </p>
        {alert.buttonUrl && (
          <a
            href={lh(alert.buttonUrl)}
            onClick={follow}
            {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
            className="btn-hover mt-7 inline-flex items-center gap-2 rounded-full bg-gold-metallic px-7 py-3.5 text-sm font-bold text-charcoal shadow-gold-glow"
          >
            {t(alert.buttonEn!, alert.buttonAr!)}
            <ArrowRight size={15} className="rtl:rotate-180" />
          </a>
        )}
      </div>
    </dialog>
  );
}
