import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Mousewheel } from 'swiper/modules';
import SmartImage from '@/components/SmartImage';
import 'swiper/css';
import 'swiper/css/free-mode';

function MuseCard({ muse }) {
  return (
    <Link to={`/muses/${muse.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow duration-500 bg-noir/5">
        <SmartImage
          src={muse.imageUrl}
          alt={muse.name}
          name={muse.name}
          fill
          sizes="(max-width: 640px) 70vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir/90 via-noir/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-serif text-white text-sm sm:text-base tracking-wide drop-shadow-md truncate">
            {(muse.name || '').toUpperCase()}
          </h3>
          {muse.title && (
            <p className="text-white/70 text-[11px] sm:text-xs mt-1 line-clamp-1">
              {muse.title}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}

export default function MusesSection({ muses: rawMuses = [] }) {
  const muses = Array.isArray(rawMuses) ? rawMuses : [];

  return (
    <section className="py-14 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 bg-gradient-to-b from-cream via-cream to-cream-dark/95">
      <div className="flex flex-col items-center">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-noir text-center tracking-[0.3em] font-light">
          MUSES
        </h2>
        <span className="mt-3 block w-10 h-px bg-noir/40" aria-hidden />
      </div>

      <div className="max-w-[1600px] mx-auto w-full mt-8">
        {muses.length > 0 ? (
          <Swiper
            modules={[FreeMode, Mousewheel]}
            slidesPerView={1.25}
            spaceBetween={16}
            freeMode={{ enabled: true, momentum: true }}
            mousewheel={{ forceToAxis: true }}
            grabCursor
            breakpoints={{
              640: { slidesPerView: 2.2, spaceBetween: 18 },
              768: { slidesPerView: 3, spaceBetween: 20 },
              1024: { slidesPerView: 4, spaceBetween: 24 },
            }}
            className="!pb-2"
          >
            {muses.map((m) => (
              <SwiperSlide key={m._id}>
                <MuseCard muse={m} />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="py-16 text-center text-noir/50 font-serif text-sm">
            No muses available yet.
          </div>
        )}
      </div>
    </section>
  );
}
