import { Helmet } from 'react-helmet-async';
import { getManifesto } from '@/lib/api';
import { useFetch } from '@/hooks/useFetch';

export default function Manifesto() {
  const { data } = useFetch(() => getManifesto(), []);
  const items = (data?.items ?? []).filter((item) => item.visible !== false);

  return (
    <div className="pt-14 min-h-screen">
      <Helmet>
        <title>Manifesto — Venusescort</title>
        <meta name="description" content="The House manifesto. Standards and principles." />
      </Helmet>
      <section className="py-16 px-4">
        <div className="max-w-[1600px] mx-auto">
          <div className="max-w-2xl mx-auto">
            <h1 className="font-serif text-4xl sm:text-5xl text-noir mb-16">MANIFESTO</h1>
            <div className="space-y-8">
              {items.map((item, i) => (
                <p key={i} className="text-noir/90 leading-relaxed">
                  <span className="font-serif font-semibold text-noir">{item.number}.</span>{' '}
                  {item.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
