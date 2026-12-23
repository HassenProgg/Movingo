'use client';

import { ArrowDown, ArrowUpRight, Check, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useLanguage } from '@/lib/LanguageContext';
import Reveal from './Reveal';

export default function Hero({ t }: { t: any }) {
  const { language } = useLanguage();
  const copy = {
    fr: { eyebrow: 'DÉMÉNAGEMENT & TRANSPORT · TUNISIE', title: 'Un déménagement', accent: 'bien organisé.', description: 'De la préparation à l’installation, des prestations adaptées à votre logement et à votre calendrier.', cta: 'Obtenir un devis', discover: 'Découvrir nos services', label: 'MOVINGO · TUNISIE', detail: 'Préparation, transport, installation.', box: 'MOVINGO', note: 'Déménagement & transport', free: 'Devis gratuit · Sans engagement', photoMain: 'Chargement du camion par un déménageur MOVINGO', photoSide: 'Piano à queue pris en charge' },
    en: { eyebrow: 'MOVING & TRANSPORT · TUNISIA', title: 'A move,', accent: 'well planned.', description: 'From preparation to installation, choose the services that suit your home and schedule.', cta: 'Request a quote', discover: 'Explore our services', label: 'MOVINGO · TUNISIA', detail: 'Preparation, transport, installation.', box: 'MOVINGO', note: 'Moving & transport', free: 'Free quote · No obligation', photoMain: 'A MOVINGO mover loading the truck', photoSide: 'A grand piano being handled' },
    ar: { eyebrow: 'نقل الأثاث · تونس', title: 'نقل منظّم،', accent: 'وفق احتياجاتكم.', description: 'من التحضير إلى التركيب، اختاروا الخدمات المناسبة لمسكنكم والموعد المحدد.', cta: 'اطلبوا عرض سعر', discover: 'اكتشفوا خدماتنا', label: 'MOVINGO · تونس', detail: 'التحضير والنقل والتركيب.', box: 'MOVINGO', note: 'نقل الأثاث', free: 'عرض سعر مجاني · دون التزام', photoMain: 'تحميل الشاحنة', photoSide: 'نقل بيانو' }
  }[language];
  return <section id="home" className="editorial-hero">
    <div className="site-container hero-grid">
      <Reveal className="hero-copy">
        <p className="eyebrow"><span className="red-dot" />{copy.eyebrow}</p>
        <h1>{copy.title}<br /><em>{copy.accent}</em></h1>
        <p className="hero-description">{copy.description}</p>
        <div className="hero-actions"><a href="#quote" className="button-primary">{copy.cta}<ArrowUpRight size={19} /></a><a href="tel:+21624190486" className="phone-link" dir="ltr">24 190 486</a></div>
        <p className="quiet-note">{copy.free}</p>
        <div className="hero-assurances">{[t.hero.trust[0], t.hero.trust[2]].map((v: string) => <span key={v}><Check size={14} />{v}</span>)}</div>
      </Reveal>
      <Reveal className="hero-art" delay={0.15}>
        <figure className="hero-photo"><Image src="/photos/chargement-camion.jpg" alt={copy.photoMain} fill priority sizes="(max-width: 600px) 100vw, 45vw" /></figure>
        <figure className="hero-inset"><Image src="/photos/piano-a-queue.jpg" alt={copy.photoSide} fill sizes="(max-width: 600px) 45vw, 18vw" /></figure>
        <div className="hero-badge" aria-hidden="true"><Image src="/movingo-symbol-transparent.png" alt="" width={1774} height={887} sizes="60px" /></div>
        <div className="scene-caption"><div><span>{copy.label}</span><strong>{copy.detail}</strong></div><ArrowRight size={28} strokeWidth={1} /></div>
      </Reveal>
    </div>
    <div className="site-container hero-bottom"><a href="#services"><ArrowDown size={15} />{copy.discover}</a><span>01 — MOVINGO</span></div>
  </section>;
}
