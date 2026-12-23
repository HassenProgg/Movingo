'use client';

import Image from 'next/image';
import { useLanguage } from '@/lib/LanguageContext';
import Reveal from './Reveal';

type Shot = { src: string; layout: string; fr: string; en: string; ar: string };

const shots: Shot[] = [
  { src: '/photos/piano-a-queue.jpg', layout: 'shot-feature', fr: 'Piano à queue, déplacé avec précaution', en: 'Grand piano, moved with care', ar: 'نقل بيانو كبير بعناية' },
  { src: '/photos/bureaux-installes.jpg', layout: 'shot-tall', fr: 'Bureaux réinstallés, postes prêts', en: 'Offices set up, desks ready', ar: 'مكاتب أعيد تركيبها وجاهزة' },
  { src: '/photos/ecrans-emballes.jpg', layout: 'shot-square', fr: 'Écrans emballés un par un', en: 'Screens wrapped one by one', ar: 'تغليف الشاشات واحدة تلو الأخرى' },
  { src: '/photos/chargement-camion.jpg', layout: 'shot-square', fr: 'Chargement soigné du camion', en: 'Careful truck loading', ar: 'تحميل الشاحنة بعناية' },
  { src: '/photos/mobilier-protege.jpg', layout: 'shot-square', fr: 'Mobilier protégé sous film', en: 'Furniture shrink-wrapped', ar: 'حماية الأثاث بالتغليف' },
  { src: '/photos/canape-filme.jpg', layout: 'shot-square', fr: 'Canapé emballé pour le transport', en: 'Sofa wrapped for transport', ar: 'تغليف الأريكة للنقل' },
  { src: '/photos/open-space.jpg', layout: 'shot-wide', fr: 'Transfert d’un open space', en: 'Open-plan office relocation', ar: 'نقل مكتب مفتوح' },
];

export default function Gallery() {
  const { language } = useLanguage();
  const c = {
    fr: { label: 'NOS RÉALISATIONS', title: 'Des chantiers réels,', accent: 'menés avec soin.', intro: 'Quelques photos de nos interventions récentes : maisons, bureaux et objets délicats.' },
    en: { label: 'OUR WORK', title: 'Real moves,', accent: 'handled with care.', intro: 'A few photos from recent jobs: homes, offices and delicate items.' },
    ar: { label: 'أعمالنا', title: 'عمليات نقل حقيقية،', accent: 'منجزة بعناية.', intro: 'صور من تدخلاتنا الأخيرة: منازل ومكاتب وأغراض حساسة.' },
  }[language];

  return (
    <section id="gallery" className="section-space gallery-section">
      <div className="site-container">
        <Reveal className="section-heading">
          <div><p className="eyebrow">{c.label}</p><h2>{c.title}<br /><em>{c.accent}</em></h2></div>
          <p className="section-intro">{c.intro}</p>
        </Reveal>
        <div className="gallery-grid">
          {shots.map((s, i) => (
            <Reveal key={s.src} delay={(i % 4) * 0.06} className={`gallery-shot ${s.layout}`}>
              <figure>
                <Image src={s.src} alt={s[language]} fill sizes={s.layout === 'shot-feature' || s.layout === 'shot-wide' ? '(max-width: 800px) 100vw, 50vw' : '(max-width: 800px) 50vw, 25vw'} />
                <figcaption><span>{String(i + 1).padStart(2, '0')}</span>{s[language]}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
