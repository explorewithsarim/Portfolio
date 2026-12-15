import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { getMailtoUrl, getWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  const [waName, setWaName] = useState('');
  const [waProjectType, setWaProjectType] = useState('SaaS Application');
  const [waMessage, setWaMessage] = useState('');

  // Formspree state (only used when VITE_FORMSPREE_ENDPOINT is configured)
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState('');

  const directWhatsAppUrl = getWhatsAppUrl(
    'Assalam-o-Alaikum Sarim, I would like to discuss a web or SaaS project.'
  );
  const emailUrl = getMailtoUrl('Project Inquiry — SARIM.DEV');
  const hasWhatsApp = Boolean(directWhatsAppUrl);
  const hasEmail = Boolean(emailUrl);
  const hasLinkedIn = Boolean(siteConfig.LINKEDIN_URL);
  const hasFormEndpoint = Boolean(siteConfig.FORMSPREE_ENDPOINT);

  const handleWhatsAppBrief = (event: FormEvent) => {
    event.preventDefault();
    const composed = [
      'Assalam-o-Alaikum Muhammad Sarim,',
      waName ? `Name: ${waName}` : '',
      `Project Type: ${waProjectType}`,
      waMessage ? `Details: ${waMessage}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = getWhatsAppUrl(composed);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleFormspreeSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!siteConfig.FORMSPREE_ENDPOINT) return;

    setFormState('submitting');
    setFormError('');

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(siteConfig.FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setFormState('success');
        form.reset();
      } else {
        setFormState('error');
        setFormError('Unable to send message right now. Please use WhatsApp or direct email.');
      }
    } catch {
      setFormState('error');
      setFormError('Network error while sending message. Please try again or use direct channels.');
    }
  };

  return (
    <section
      id="contact"
      className="bg-slate-50/70 py-20 dark:bg-[#080D18] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Have an Idea? Let's Build Something Great."
            description="Whether you need a business website, a custom web application, or a SaaS solution, I'd love to hear about your project."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <Reveal className="lg:col-span-6" delayMs={60}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {/* WhatsApp */}
              {hasWhatsApp && directWhatsAppUrl ? (
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-500/50 dark:border-slate-800 dark:bg-[#0C1322]"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        WhatsApp Chat
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Click to start a direct conversation
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-slate-400 transition group-hover:text-emerald-500"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <div className="flex items-center justify-between rounded-2xl border border-dashed border-slate-300 bg-white/70 p-5 dark:border-slate-700 dark:bg-[#0C1322]/70">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        WhatsApp Contact
                      </p>
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        Placeholder: configure WHATSAPP_NUMBER
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Email */}
              {hasEmail && emailUrl ? (
                <a
                  href={emailUrl}
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#F97316]/50 dark:border-slate-800 dark:bg-[#0C1322]"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F97316]/10 text-[#F97316]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        Email Me
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {siteConfig.EMAIL_ADDRESS}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-slate-400 transition group-hover:text-[#F97316]"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <div className="flex items-center justify-between rounded-2xl border border-dashed border-slate-300 bg-white/70 p-5 dark:border-slate-700 dark:bg-[#0C1322]/70">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F97316]/10 text-[#F97316]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        Email Contact
                      </p>
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        Placeholder: configure EMAIL_ADDRESS
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* GitHub */}
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#F97316]/50 dark:border-slate-800 dark:bg-[#0C1322]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                    <GitHubIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      GitHub Profile
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      github.com/explorewithsarim
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="h-4 w-4 text-slate-400 transition group-hover:text-[#F97316]"
                  aria-hidden="true"
                />
              </a>

              {/* LinkedIn */}
              {hasLinkedIn ? (
                <a
                  href={siteConfig.LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#F97316]/50 dark:border-slate-800 dark:bg-[#0C1322]"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500">
                      <LinkedInIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        LinkedIn
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Connect professionally
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-slate-400 transition group-hover:text-sky-500"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <div className="flex items-center justify-between rounded-2xl border border-dashed border-slate-300 bg-white/70 p-5 dark:border-slate-700 dark:bg-[#0C1322]/70">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500">
                      <LinkedInIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        LinkedIn Profile
                      </p>
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        Placeholder: configure LINKEDIN_URL
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          {/* Right Panel: Real Form (only if configured), WhatsApp Brief Builder, or Honest Setup Guidance */}
          <Reveal className="lg:col-span-6" delayMs={120}>
            {hasFormEndpoint ? (
              <form
                onSubmit={handleFormspreeSubmit}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0C1322] sm:p-8"
              >
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Send a Project Inquiry
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Share a few details about what you&apos;re building and I&apos;ll get back to you.
                </p>

                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. Ahmed Khan"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#F97316] dark:border-slate-700 dark:bg-[#090F1D] dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#F97316] dark:border-slate-700 dark:bg-[#090F1D] dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell me about your business goals, features needed, and timeline..."
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#F97316] dark:border-slate-700 dark:bg-[#090F1D] dark:text-white"
                    />
                  </div>

                  {formState === 'success' ? (
                    <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Thank you! Your message has been sent successfully.
                    </div>
                  ) : null}

                  {formState === 'error' ? (
                    <div className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs font-medium text-rose-600 dark:text-rose-400">
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {formError}
                    </div>
                  ) : null}

                  <button
                    type="submit"
                    disabled={formState === 'submitting'}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#EA580C] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {formState === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            ) : hasWhatsApp ? (
              <form
                onSubmit={handleWhatsAppBrief}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0C1322] sm:p-8"
              >
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Quick WhatsApp Project Brief
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Fill out a quick summary and continue directly in WhatsApp click-to-chat.
                </p>

                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="wa-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="wa-name"
                      type="text"
                      value={waName}
                      onChange={(e) => setWaName(e.target.value)}
                      placeholder="e.g. Tariq Mahmood"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#F97316] dark:border-slate-700 dark:bg-[#090F1D] dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="wa-type"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      What are you looking to build?
                    </label>
                    <select
                      id="wa-type"
                      value={waProjectType}
                      onChange={(e) => setWaProjectType(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#F97316] dark:border-slate-700 dark:bg-[#090F1D] dark:text-white"
                    >
                      <option value="SaaS Application">SaaS Application</option>
                      <option value="Business Website">Business Website</option>
                      <option value="Admin Dashboard / Management System">
                        Admin Dashboard / Management System
                      </option>
                      <option value="E-commerce Store">E-commerce Store</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="wa-message"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Brief Project Summary
                    </label>
                    <textarea
                      id="wa-message"
                      rows={3}
                      value={waMessage}
                      onChange={(e) => setWaMessage(e.target.value)}
                      placeholder="Share your idea, key features, or questions..."
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#F97316] dark:border-slate-700 dark:bg-[#090F1D] dark:text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Continue on WhatsApp
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0C1322] sm:p-8">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F97316]/10 px-3 py-1 text-xs font-semibold text-[#F97316]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {siteConfig.location}
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                    Ready to Discuss Your Project
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    I build custom business websites, management systems, and MERN stack SaaS
                    applications tailored to your exact operational workflow.
                  </p>

                  <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 dark:border-slate-700 dark:bg-[#090F1D]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Contact Configuration Pending
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      To activate WhatsApp click-to-chat, direct email, LinkedIn, or the contact
                      form, configure{' '}
                      <code className="font-mono text-[#F97316]">VITE_WHATSAPP_NUMBER</code>,{' '}
                      <code className="font-mono text-[#F97316]">VITE_EMAIL_ADDRESS</code>,{' '}
                      <code className="font-mono text-[#F97316]">VITE_LINKEDIN_URL</code>, or{' '}
                      <code className="font-mono text-[#F97316]">VITE_FORMSPREE_ENDPOINT</code> in{' '}
                      <code className="font-mono">.env</code> or{' '}
                      <code className="font-mono">src/config/siteConfig.ts</code>.
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <a
                    href={siteConfig.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#EA580C]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    Explore Code on GitHub
                  </a>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
