import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Send } from 'lucide-react';
import { SITE } from '../site';

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: '', email: '', subject: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Indiquez votre nom.';
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Indiquez une adresse email valide.';
  if (f.subject.trim().length < 3) e.subject = 'Indiquez l’objet de votre message.';
  if (f.message.trim().length < 10) e.message = 'Votre message doit contenir au moins 10 caractères.';
  return e;
}

/*
  Formulaire de contact fonctionnel sans serveur :
  après validation, il ouvre Gmail (ou, à défaut, la messagerie par défaut)
  avec l'objet et le message déjà remplis, adressés à hervehardi@gmail.com.
  Un champ caché "piège à robots" remplace la fausse case "I'm not a robot".
*/
export function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [honeypot, setHoneypot] = useState('');
  const [sent, setSent] = useState(false);

  const update = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // envoi automatique par un robot : ignoré
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    const subject = fields.subject.trim();
    const body = `${fields.message.trim()}\n\n— ${fields.name.trim()}\n${fields.email.trim()}`;
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${SITE.email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const win = window.open(gmail, '_blank', 'noopener,noreferrer');
    if (!win) window.location.href = mailto; // fenêtre bloquée : messagerie par défaut
    setSent(true);
    setFields(EMPTY);
  };

  const inputClass = (key: keyof Fields) =>
    `w-full px-4 py-3 bg-white border rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-shadow ${
      errors[key] ? 'border-red-400' : 'border-gray-300'
    }`;

  const ErrorText = ({ k }: { k: keyof Fields }) =>
    errors[k] ? (
      <p id={`contact-${k}-error`} className="mt-1.5 text-sm text-red-600">
        {errors[k]}
      </p>
    ) : null;

  const aria = (k: keyof Fields) => ({
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `contact-${k}-error` : undefined,
  });

  return (
    <form className="space-y-6" onSubmit={onSubmit} noValidate>
      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm"
          >
            <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Votre message est prêt dans un nouvel onglet : il ne reste qu’à cliquer sur « Envoyer ». Merci, je vous
              réponds rapidement !
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-gray-700 mb-2">
            Nom <span aria-hidden="true">*</span>
          </label>
          <input id="contact-name" type="text" autoComplete="name" required value={fields.name} onChange={update('name')} className={inputClass('name')} placeholder="Votre nom" {...aria('name')} />
          <ErrorText k="name" />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-gray-700 mb-2">
            Email <span aria-hidden="true">*</span>
          </label>
          <input id="contact-email" type="email" autoComplete="email" required value={fields.email} onChange={update('email')} className={inputClass('email')} placeholder="votre.email@exemple.com" {...aria('email')} />
          <ErrorText k="email" />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-sm font-semibold text-gray-700 mb-2">
          Sujet <span aria-hidden="true">*</span>
        </label>
        <input id="contact-subject" type="text" required value={fields.subject} onChange={update('subject')} className={inputClass('subject')} placeholder="Objet de votre message" {...aria('subject')} />
        <ErrorText k="subject" />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-gray-700 mb-2">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea id="contact-message" rows={6} required value={fields.message} onChange={update('message')} className={`${inputClass('message')} resize-none`} placeholder="Décrivez votre projet ou votre question..." {...aria('message')} />
        <ErrorText k="message" />
      </div>

      {/* Piège à robots : invisible pour les visiteurs */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Site web</label>
        <input id="contact-website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <p className="text-xs text-gray-500">* Champs obligatoires</p>

      <button
        type="submit"
        className="group w-full px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 active:scale-[0.99] transition-all shadow-lg hover:shadow-xl font-semibold flex items-center justify-center gap-2"
      >
        Envoyer le message
        <Send className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
      </button>
    </form>
  );
}
