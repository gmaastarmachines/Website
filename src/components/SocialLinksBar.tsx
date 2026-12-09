import React, {useRef, useState} from 'react';
import {Facebook, Instagram, Youtube} from 'lucide-react';
import {COMPANY_PROFILE, type SocialProfile} from '../data/company';
import {WhatsAppContactModal} from './WhatsAppContactModal';
import {WhatsAppIcon} from './WhatsAppIcon';

function getSocialIcon(id: SocialProfile['id']) {
  if (id === 'instagram') return Instagram;
  if (id === 'facebook') return Facebook;
  return Youtube;
}

export const SocialLinksBar: React.FC = () => {
  const [whatsAppModalOpen, setWhatsAppModalOpen] = useState(false);
  const whatsAppTriggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <button
          ref={whatsAppTriggerRef}
          type="button"
          onClick={() => setWhatsAppModalOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={whatsAppModalOpen}
          aria-label="Chat with Gmaaster Instruments on WhatsApp"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:border-[#25D366]/75 hover:text-white text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        >
          <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
          <span>WhatsApp</span>
        </button>

        {COMPANY_PROFILE.socialProfiles.map((profile) => {
          const Icon = getSocialIcon(profile.id);

          if (profile.url) {
            return (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                aria-label={`Visit Gmaastar Instruments on ${profile.name}`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{profile.name}</span>
                {profile.handle && (
                  <span className="text-xs text-[var(--text-muted)]">{profile.handle}</span>
                )}
              </a>
            );
          }

          return (
            <span
              key={profile.id}
              aria-label={`${profile.name} profile URL not yet provided`}
              title={`${profile.name} official link will be activated once provided`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card-muted)] text-[var(--text-muted)] text-sm whitespace-nowrap shrink-0"
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{profile.name}</span>
              <span className="text-xs">(Link pending)</span>
            </span>
          );
        })}
      </div>

      <WhatsAppContactModal
        isOpen={whatsAppModalOpen}
        onClose={() => setWhatsAppModalOpen(false)}
        triggerRef={whatsAppTriggerRef}
      />
    </>
  );
};
