import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { getSite, getMuses, getDisciplines, getManifesto } from '@/lib/api';
import { useFetch } from '@/hooks/useFetch';
import { fadeUp, inViewProps, pageTransition } from '@/lib/motion';
import SmartImage from '@/components/SmartImage';
import MusesSection from '@/components/MusesSection';
import ManifestoPreview from '@/components/ManifestoPreview';
import ContactSection from '@/components/ContactSection';

const HERO_BG =
  'https://static.wixstatic.com/media/nsplsh_63694f354c3870696e3841~mv2_d_4480_6720_s_4_2.jpg';

const DISCIPLINE_INTROS = {
  kink: { tagline: 'The art of intensity.' },
  somatics: { tagline: 'Slow, deliberate, unnervingly honest.' },
  femme: { tagline: 'Where the erotic fully belongs to her.' },
};

export default function Home() {
  const { data: site } = useFetch(() => getSite(), []);
  const { data: muses } = useFetch(() => getMuses(), [], []);
  const { data: disciplinesRaw } = useFetch(() => getDisciplines(), [], []);
  const { data: manifesto } = useFetch(() => getManifesto(), []);

  const disciplines = Array.isArray(disciplinesRaw)
    ? disciplinesRaw
    : disciplinesRaw?.data ?? [];

  const brandName = site?.brandName || 'Venusescort';
  const slogan = site?.slogan || 'A standards-based collective of untamed muses.';
  const heroImageUrl = site?.heroImageUrl || HERO_BG;

  const bySlug = Object.fromEntries((disciplines || []).map((d) => [d.slug, d]));
  const renderDiscipline = (slug, fallbackTitle, fallbackTagline, align) => {
    const d = bySlug[slug];
    return (
      <Link to="/disciplines" className="group block">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] leading-none tracking-[0.2em] font-semibold text-shiny group-hover:opacity-90 transition-opacity">
          {(d?.title || fallbackTitle).toUpperCase()}
        </h2>
        <p className="mt-3 text-lg sm:text-[19px] tracking-[0.06em] text-cream/70 font-light">
          {DISCIPLINE_INTROS[slug]?.tagline || d?.definition || fallbackTagline}
        </p>
      </Link>
    );
  };

  return (
    <motion.div {...pageTransition}>
      <Helmet>
        <title>Venusescort — A Standards-Based Collective of Untamed Muses</title>
        <meta name="description" content="A standards-based collective of untamed muses." />
      </Helmet>

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <SmartImage
            src={heroImageUrl}
            alt=""
            eager
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-noir/40" />
        </div>
        <div className="relative z-10 w-full max-w-[1600px] mx-auto min-h-screen flex flex-col items-center justify-center">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-serif text-5xl sm:text-7xl md:text-8xl text-shiny text-center"
          >
            {brandName.toUpperCase()}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute bottom-8 left-8 text-cream/90 text-sm max-w-xs text-left tracking-wide"
          >
            {slogan}
          </motion.p>
        </div>
      </section>

      {/* Disciplines */}
      <section className="relative min-h-screen flex items-center justify-center py-16 bg-gradient-to-br from-noir via-[#1a1812] to-noir">
        <div className="max-w-[1600px] mx-auto w-full px-6 sm:px-12 md:px-16 h-full flex items-center">
          <motion.div
            {...inViewProps}
            className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-[1fr_1fr] gap-y-16 md:gap-y-20 gap-x-8 items-center w-full min-h-[55vh] md:min-h-[70vh]"
          >
            <div className="md:justify-self-start text-center md:text-left order-1 flex flex-col justify-center min-h-[140px] md:min-h-[180px]">
              {renderDiscipline('kink', 'Kink', 'The art of intensity.')}
            </div>
            <div className="hidden md:block order-2" />
            <div className="md:justify-self-end text-center md:text-right order-3 flex flex-col justify-center min-h-[140px] md:min-h-[180px]">
              {renderDiscipline('femme', 'Femme', 'Where the erotic fully belongs to her.')}
            </div>
            <div className="hidden md:block order-4" />
            <div className="flex flex-col justify-center items-center order-5 md:col-start-2 md:row-start-2 min-h-[140px] md:min-h-[180px]">
              {renderDiscipline('somatics', 'Somatics', 'Slow, deliberate, unnervingly honest.')}
            </div>
            <div className="hidden md:block order-6" />
          </motion.div>
        </div>
      </section>

      <MusesSection muses={muses} />

      <ManifestoPreview items={manifesto?.items ?? []} />

      {/* Manifesto */}
      <section className="relative py-24 md:py-32 px-4 bg-cream overflow-hidden">
        {/* Soft vignette to lift the panel off the background */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,224,213,0.85),transparent_72%)]" />
        <motion.div {...inViewProps} className="relative max-w-4xl mx-auto">
          <div className="relative border border-noir/15 px-6 py-16 sm:px-16 sm:py-20 text-center bg-cream/40 backdrop-blur-[1px]">
            {/* Ornamental corner marks */}
            <span className="absolute -top-px -left-px h-7 w-7 border-l border-t border-noir/50" aria-hidden />
            <span className="absolute -top-px -right-px h-7 w-7 border-r border-t border-noir/50" aria-hidden />
            <span className="absolute -bottom-px -left-px h-7 w-7 border-l border-b border-noir/50" aria-hidden />
            <span className="absolute -bottom-px -right-px h-7 w-7 border-r border-b border-noir/50" aria-hidden />

            {/* Faint numeral watermark */}
            <span
              className="pointer-events-none absolute -right-2 -bottom-6 font-serif text-[140px] leading-none text-noir/[0.04] select-none"
              aria-hidden
            >
              X
            </span>

            <p className="text-[10px] uppercase tracking-[0.45em] text-noir/50">
              The Manifesto
            </p>

            {/* Divider: line · diamond · line */}
            <div className="mt-7 mb-9 flex items-center justify-center gap-3" aria-hidden>
              <span className="h-px w-10 bg-noir/25" />
              <span className="h-1.5 w-1.5 rotate-45 bg-noir/40" />
              <span className="h-px w-10 bg-noir/25" />
            </div>

            <p className="font-serif text-2xl sm:text-3xl md:text-[40px] text-noir leading-[1.25] tracking-[0.01em]">
              Only those who hold the standard
              <br className="hidden sm:block" /> enter the House.
            </p>

            <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-noir/45">
              Ten principles. One threshold.
            </p>

            <Link
              to="/manifesto"
              className="group mt-10 inline-flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase text-noir pb-1.5 border-b border-noir/30 hover:border-noir transition-colors duration-300"
            >
              Read the Manifesto
              <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                →
              </span>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Contact */}
      <section className="py-16 px-4 bg-noir text-cream border-t border-cream/10">
        <ContactSection />
      </section>
    </motion.div>
  );
}
