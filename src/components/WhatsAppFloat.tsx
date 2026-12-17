import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../config';
import { useLanguage } from '../context/LanguageContext';

export function WhatsAppFloat() {
  const { t } = useLanguage();

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsappFloat}
      className="fixed bottom-20 lg:bottom-6 inset-inline-end-5 z-40 inline-flex items-center gap-2.5 min-h-[48px] px-4 py-2.5 rounded-[10px] bg-[#2E3136]/92 text-[#F6F2E9] border border-[#C8A464]/55 shadow-lg backdrop-blur-md hover:border-[#C8A464] hover:bg-[#4A1525] transition-colors duration-300"
    >
      <MessageCircle className="w-5 h-5 text-[#C8A464] shrink-0" />
      <span className="hidden sm:inline text-xs font-ui font-medium tracking-wide whitespace-nowrap">
        {t.whatsappFloat}
      </span>
    </a>
  );
}
