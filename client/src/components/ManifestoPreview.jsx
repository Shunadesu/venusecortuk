import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cardItem, inViewProps, stagger } from '@/lib/motion';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

function toRoman(index) {
  return ROMAN[index] || String(index + 1);
}

/**
 * Compact manifesto teaser for the home page: first three principles on noir.
 * Props: items = [{ number, text, visible }]
 */
export default function ManifestoPreview({ items = [] }) {
  const visible = items.filter((item) => item.visible !== false).slice(0, 3);
  if (!visible.length) return null;

  return (
    <section className="relative overflow-hidden bg-noir text-cream py-24 md:py-32 px-6 sm:px-12 md:px-16">
      {/* Soft gradient + watermark */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(245,240,232,0.07),transparent_60%)]" />
      <span
        className="pointer-events-none absolute -right-6 -bottom-16 font-serif text-[220px] leading-none text-cream/[0.04] select-none"
        aria-hidden
      >
        X
      </span>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-16 md:grid-cols-12 md:gap-12">
        {/* Heading column */}
        <motion.div {...inViewProps} className="md:col-span-4">
          <div className="md:sticky md:top-24">
            <p className="text-[10px] uppercase tracking-[0.45em] text-cream/50">
              The Manifesto
            </p>
            <h2 className="mt-6 font-serif text-3xl sm:text-4xl md:text-[40px] leading-[1.15] tracking-[0.01em]">
              Ten principles.
              <br />
              One threshold.
            </h2>
            <div className="mt-8 flex items-center gap-3" aria-hidden>
              <span className="h-px w-10 bg-cream/25" />
              <span className="h-1.5 w-1.5 rotate-45 bg-cream/40" />
            </div>
            <Link
              to="/manifesto"
              className="group mt-8 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-cream/80 pb-1.5 border-b border-cream/25 hover:border-cream hover:text-cream transition-colors duration-300"
            >
              Read the full manifesto
              <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                →
              </span>
            </Link>
          </div>
        </motion.div>

        {/* Principles */}
        <motion.ol
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="md:col-span-8 md:col-start-5"
        >
          {visible.map((item, index) => (
            <motion.li
              key={item.number || index}
              variants={cardItem}
              className="relative border-t border-cream/10 py-10 first:border-t-0 first:pt-0 last:pb-0"
            >
              <span
                className="pointer-events-none absolute right-0 top-6 select-none font-serif text-6xl sm:text-7xl leading-none text-cream/10 md:text-8xl"
                aria-hidden
              >
                {toRoman(index)}
              </span>
              <div className="relative max-w-xl">
                <p className="text-[10px] uppercase tracking-[0.35em] text-cream/40">
                  Principle {toRoman(index)}
                </p>
                <p className="mt-4 font-serif text-xl sm:text-2xl leading-relaxed text-cream/90">
                  {item.text}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
