import React from 'react';
import { MessageSquare } from 'lucide-react';

export default function WhatsAppFloat() {
  const companyPhone = "923001234567"; // SAB CHEMICALS WhatsApp Hotline
  const message = encodeURIComponent("Hello SAB CHEMICALS (Siddiqui & Brothers Chemicals), I would like to inquire about your janitorial products and commercial bulk pricing.");
  const whatsappUrl = `https://wa.me/${companyPhone}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float group"
      title="Quick WhatsApp Order & Inquiry"
      aria-label="Direct WhatsApp Contact"
    >
      <MessageSquare size={30} className="transform group-hover:rotate-12 transition-transform" />
    </a>
  );
}
