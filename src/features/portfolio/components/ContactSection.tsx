import React, { useState } from 'react';
import { ExternalLink, Globe, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Send, Share2, Youtube } from 'lucide-react';
import { CONTACT_SECTION_DATA, DEFAULT_CONTACT_DETAILS } from '../portfolio.data';
import type { CompanyContactDetails, ContactEnquiryContext } from '../portfolio.types';
import styles from '../PortfolioPage.module.css';

interface ContactSectionProps {
  assetBasePath: string;
  contactHref?: string;
  onContactClick?: (context: ContactEnquiryContext) => void;
  details: CompanyContactDetails;
  showColophon: boolean;
}

type InquiryTab = 'general' | 'project' | 'consultation' | 'audit';

const TABS: { id: InquiryTab; label: string; title: string; lead: string; subject: string; fields: string[] }[] = [
  { id: 'general', label: 'General Inquiry', title: 'General Inquiry', lead: 'Questions about Trevyk Technologies, partnerships, or capabilities.', subject: 'General Inquiry — Trevyk Technologies', fields: ['Full Name', 'Business Email', 'Company / Organization', 'Phone / WhatsApp (Optional)', 'Subject', 'Message'] },
  { id: 'project', label: 'Project Inquiry', title: 'Tell Us About Your Project', lead: 'Share the problem, opportunity, or product you want to build.', subject: 'Project Inquiry — Trevyk Technologies', fields: ['Full Name', 'Business Email', 'Company / Organization', 'Phone / WhatsApp', 'Project Type', 'Project Details'] },
  { id: 'consultation', label: 'Consultation Request', title: 'Book a Consultation', lead: 'Start with a focused conversation about your next digital move.', subject: 'Consultation Request — Trevyk Technologies', fields: ['Full Name', 'Business Email', 'Company / Organization', 'Phone / WhatsApp', 'Topic for Discussion', 'What would you like to explore?'] },
  { id: 'audit', label: 'Complimentary Audit / Demo', title: 'Request a Complimentary Audit or Demo', lead: 'Choose the most relevant review or demonstration for your business.', subject: 'Complimentary Audit / Demo Request — Trevyk Technologies', fields: ['Full Name', 'Business Email', 'Company / Organization', 'Website / Product URL', 'Audit or Demo Type', 'What would you like us to review?'] },
];

const normaliseUrl = (value: string) => value.startsWith('http') ? value : `https://${value}`;
const optionalValue = (value: string | undefined, placeholder: string) => value?.trim() || placeholder;

export const ContactSection: React.FC<ContactSectionProps> = ({ assetBasePath, contactHref, onContactClick, details, showColophon }) => {
  const [activeTab, setActiveTab] = useState<InquiryTab>('general');
  const [qrFailed, setQrFailed] = useState(false);
  const tab = TABS.find((item) => item.id === activeTab) ?? TABS[0];
  const websiteHref = details.websiteUrl || '/';
  const phoneValue = details.phone?.value.trim();
  const whatsappValue = details.whatsapp?.value.trim();
  const toPhoneHref = phoneValue ? `tel:${phoneValue.replace(/[^+\d]/g, '')}` : undefined;
  const toWhatsAppHref = whatsappValue ? `https://wa.me/${whatsappValue.replace(/\D/g, '')}?text=${encodeURIComponent('Hello Trevyk Technologies, I would like to discuss a requirement.')}` : undefined;

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (onContactClick) {
      onContactClick({ source: `contact-${tab.id}`, subject: tab.subject });
      return;
    }
    if (contactHref) { window.location.assign(contactHref); return; }
    window.location.href = `mailto:${details.email}?subject=${encodeURIComponent(tab.subject)}`;
  };

  const channel = (label: string, value: string, href?: string, icon?: React.ReactNode, external = false) => (
    <div className={styles.contactChannel} key={label}>
      {icon}<div><span>{label}</span>{href ? <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>{value}{external && <ExternalLink size={13} />}</a> : <b>{value}</b>}</div>
    </div>
  );

  return (
    <section id="chapter-10-contact" className={styles.contactNextSection} aria-labelledby="chapter-10-heading">
      <div className={styles.container}>
        <header className={styles.contactNextHeader}>
          <p>10 — Contact · Your Next Step Starts Here</p>
          <h2 id="chapter-10-heading">Let&apos;s Build Something Meaningful Together.</h2>
          <div>Whether you&apos;re launching a new idea, improving existing systems or exploring intelligent automation, let&apos;s discuss what&apos;s possible.</div>
          <strong>{CONTACT_SECTION_DATA.connectTopics.join(' · ')}</strong>
        </header>

        <div className={styles.contactNextGrid}>
          <div className={styles.contactFormPanel}>
            <div className={styles.contactTabs} role="tablist" aria-label="Inquiry type">
              {TABS.map((item) => <button key={item.id} type="button" role="tab" aria-selected={activeTab === item.id} className={activeTab === item.id ? styles.contactTabActive : styles.contactTab} onClick={() => setActiveTab(item.id)}>{item.label}</button>)}
            </div>
            <form onSubmit={submit} className={styles.contactForm}>
              <h3>{tab.title}</h3><p>{tab.lead}</p>
              <div className={styles.contactFields}>
                {tab.fields.map((field, index) => {
                  const area = index === tab.fields.length - 1;
                  const type = field.includes('Email') ? 'email' : field.includes('Phone') ? 'tel' : 'text';
                  const required = !field.includes('Optional');
                  return <label key={field} className={area ? styles.contactFieldWide : undefined}>{field}{required ? ' *' : ''}{area ? <textarea required={required} placeholder={`Tell us about your ${tab.id === 'general' ? 'business goals, challenge, or question' : 'requirements'}`} /> : <input type={type} required={required} placeholder={field.includes('Email') ? 'you@company.com' : field.includes('Phone') ? '+91 ...' : `Your ${field.toLowerCase()}`} />}</label>;
                })}
              </div>
              <div className={styles.contactFormFooter}><span>Direct inquiries are handled confidentially at {details.email}.</span><button type="submit"><Send size={16} />Submit Request</button></div>
            </form>
          </div>

          <aside className={styles.contactDetailsPanel}>
            <h3>Direct Channels</h3>
            {channel('Email', details.email, `mailto:${details.email}`, <Mail />)}
            {channel('Website', details.websiteDisplay, websiteHref, <Globe />, true)}
            {channel('Phone', optionalValue(phoneValue, '[Editable phone number]'), toPhoneHref, <Phone />)}
            {channel('LinkedIn', details.linkedinDisplay, details.linkedinUrl, <Linkedin />, true)}
            <div className={styles.contactDetailsDivider} />
            <h3>Company Details &amp; Channels</h3>
            <div className={styles.contactDetailsList}>
              {channel('Location', optionalValue(details.location?.value, '[City, State, Country]'), details.location?.value ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(details.location.value)}` : undefined, <MapPin />, true)}
              {channel('Service coverage', optionalValue(details.serviceCoverage?.value, '[Regions served]'), undefined, <Globe />)}
              {channel('Instagram', optionalValue(details.instagram?.value, '[Instagram handle]'), details.instagram?.value ? normaliseUrl(details.instagram.value) : undefined, <Instagram />, true)}
              {channel('YouTube', optionalValue(details.youtube?.value, '[YouTube channel]'), details.youtube?.value ? normaliseUrl(details.youtube.value) : undefined, <Youtube />, true)}
              {channel('WhatsApp Business', optionalValue(whatsappValue, '[WhatsApp number]'), toWhatsAppHref, <MessageCircle />)}
              <div className={styles.contactSocialChannels}>
                <Share2 aria-hidden="true" />
                <div>
                  <span>Other Channels</span>
                  <div>
                  <a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">𝕏</a>
                  <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
                  <a href="https://www.threads.net/" target="_blank" rel="noopener noreferrer" aria-label="Threads">@</a>
                  <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <a href={websiteHref} className={styles.contactQrCard} aria-label="Visit Trevyk home page">
            {!qrFailed && <div className={styles.qrImageBox}><img src={`${assetBasePath}${CONTACT_SECTION_DATA.qrCodeSrc}`} alt={CONTACT_SECTION_DATA.qrCodeAlt} onError={() => setQrFailed(true)} /></div>}
            <div><span>Quick Access</span><strong>Scan to visit {details.websiteDisplay}</strong><p>Remote-first collaboration · Contact channels centralised in one place.</p></div>
          </a>
        </div>
        {showColophon && <div className={styles.contactColophon}>{CONTACT_SECTION_DATA.colophon}</div>}
      </div>
    </section>
  );
};
