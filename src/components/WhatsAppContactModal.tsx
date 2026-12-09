import React, {useEffect, useRef} from 'react';
import {createPortal} from 'react-dom';
import {ArrowUpRight, X} from 'lucide-react';
import {
  buildWhatsAppChatUrl,
  WHATSAPP_CONTACTS,
  WHATSAPP_PREFILLED_MESSAGE,
} from '../utils/whatsapp';
import {DEFAULT_THEME_ID} from '../utils/themeConfig';
import {WhatsAppIcon} from './WhatsAppIcon';

interface WhatsAppContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

export const WhatsAppContactModal: React.FC<WhatsAppContactModalProps> = ({
  isOpen,
  onClose,
  triggerRef,
}) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      triggerRef?.current?.focus();
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      data-theme={DEFAULT_THEME_ID}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      data-testid="whatsapp-modal-backdrop"
      className="modal-backdrop-enter fixed inset-0 z-50 bg-[#050C18]/80 backdrop-blur-[2px] p-4 sm:p-6 flex items-center justify-center"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="whatsapp-modal-title"
        aria-describedby="whatsapp-modal-description"
        data-testid="whatsapp-modal-dialog"
        className="modal-panel-enter w-full max-w-md rounded-lg border border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--text-primary)] shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-6 pt-6 pb-5 border-b border-[var(--border-subtle)] flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-md border border-[#25D366]/35 bg-[#25D366]/12 text-[#25D366] flex items-center justify-center shrink-0 mt-0.5">
              <WhatsAppIcon className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h2
                id="whatsapp-modal-title"
                className="font-display font-bold text-xl text-[var(--text-primary)] tracking-tight leading-snug"
              >
                Chat with Gmaaster Instruments
              </h2>
              <p
                id="whatsapp-modal-description"
                className="text-sm text-[var(--text-secondary)] leading-relaxed"
              >
                Choose your preferred WhatsApp number to connect with our team.
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close WhatsApp contact popup"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Selectable WhatsApp Number Options */}
        <div className="p-6 space-y-3">
          {WHATSAPP_CONTACTS.map((contact) => {
            const chatUrl = buildWhatsAppChatUrl(
              contact.e164Digits,
              WHATSAPP_PREFILLED_MESSAGE,
            );

            return (
              <a
                key={contact.id}
                href={chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`whatsapp-option-${contact.e164Digits}`}
                className="group flex items-center justify-between gap-4 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card-muted)] hover:border-[#25D366]/65 hover:bg-[#152847] px-4 py-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-md border border-[#25D366]/30 bg-[#25D366]/10 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-[#081222] group-hover:border-[#25D366] flex items-center justify-center shrink-0 transition-colors duration-150">
                    <WhatsAppIcon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono tabular-nums font-semibold text-base text-[var(--text-primary)] tracking-tight">
                      {contact.display}
                    </p>
                    <p className="text-xs font-medium text-[#25D366] mt-0.5">
                      Chat on WhatsApp
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[#25D366] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150 shrink-0"
                  aria-hidden="true"
                />
              </a>
            );
          })}

          <p className="pt-2 text-xs text-[var(--text-muted)] leading-relaxed">
            Opens WhatsApp with a pre-filled enquiry message ready for you to review and send.
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
};
