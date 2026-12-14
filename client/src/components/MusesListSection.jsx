import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SmartImage from '@/components/SmartImage';
import { cardItem, stagger } from '@/lib/motion';

function MuseCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-noir/10">
        <div className="absolute inset-0 bg-gradient-to-t from-noir/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 space-y-2">
          <div className="h-4 w-2/3 rounded bg-noir/15" />
          <div className="h-3 w-full rounded bg-noir/10" />
        </div>
      </div>
    </div>
  );
}

function MuseCard({ muse }) {
  return (
    <motion.div variants={cardItem} className="group">
      <Link to={`/muses/${muse.slug}`}>
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 ease-out bg-noir/5">
          <SmartImage
            src={muse.imageUrl}
            alt={muse.name}
            name={muse.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir/90 via-noir/30/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
            <h3 className="font-serif text-white text-lg sm:text-xl tracking-wide drop-shadow-md">
              {(muse.name || '').toUpperCase()}
            </h3>
            {muse.title && (
              <p className="text-white/75 text-xs sm:text-sm mt-1.5 line-clamp-2">
                {muse.title}
              </p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function MusesListSection({ muses: rawMuses = [], loading = false }) {
  const muses = Array.isArray(rawMuses) ? rawMuses : [];
  const showSkeleton = loading && muses.length === 0;

  return (
    <div className="pt-14 min-h-screen">
      <section className="py-16 px-4">
        <div className="max-w-[1600px] mx-auto">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h1 className="font-serif text-4xl sm:text-5xl text-noir mb-6">MUSES</h1>
            <p className="text-noir/80 text-lg">
              Creation is erotic. Eroticism is deliberate. A Muse holds both.
            </p>
            <p className="text-noir/60 mt-4">Three ways to enter the House.</p>
            <Link
              to="/disciplines"
              className="inline-block mt-6 text-sm tracking-widest uppercase text-noir/70 hover:text-noir border-b border-noir/30"
            >
              Disciplines
            </Link>
          </div>

          {showSkeleton ? (
            <div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8"
              aria-busy="true"
              aria-label="Loading muses"
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <MuseCardSkeleton key={i} />
              ))}
            </div>
          ) : muses.length > 0 ? (
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8"
              variants={stagger}
              initial="hidden"
              animate="visible"
            >
              {muses.map((m) => (
                <MuseCard key={m._id} muse={m} />
              ))}
            </motion.div>
          ) : (
            <p className="text-center text-noir/50 py-12">No muses available yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}
