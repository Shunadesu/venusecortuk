import { Helmet } from 'react-helmet-async';

export default function TermsPage() {
  return (
    <div className="pt-14 min-h-screen bg-cream-50">
      <Helmet>
        <title>Terms & Conditions — Venusescort</title>
        <meta name="description" content="The conditions under which guests and applicants may use the Venusescort site." />
      </Helmet>
      <section className="py-16 px-4">
        <div className="max-w-[1600px] mx-auto">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl sm:text-5xl text-noir mb-10">Terms &amp; Conditions</h1>
            <p className="text-noir/70 text-sm mb-8">
              These Terms &amp; Conditions (the &quot;Terms&quot;) govern your use of the Venusescort
              website and any services offered through it. By accessing or using the site, you agree
              to be bound by these Terms.
            </p>

            <div className="space-y-10 text-noir/80 leading-relaxed text-sm sm:text-base">
              <section>
                <h2 className="font-serif text-xl text-noir mb-3">1. Audience and eligibility</h2>
                <p>
                  This site is intended exclusively for adults who have reached the age required by
                  the laws of their jurisdiction to view and engage with erotic or companionship
                  services. By using the site, you confirm that you meet this requirement and that
                  it is legal for you to access such material where you are located.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">2. Nature of the service</h2>
                <p>
                  Venusescort presents information about a curated collective of independent muses.
                  The site is for informational and promotional purposes only. Nothing on the site
                  should be interpreted as an offer, solicitation, or guarantee of any specific
                  service.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">3. House standards</h2>
                <p>
                  The House is built on standards of consent, safety, and mutual respect. Any use of
                  the site or contact with the House that is abusive, harassing, or unlawful is
                  strictly prohibited and may result in access being withdrawn.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">4. Your responsibilities</h2>
                <ul className="list-disc pl-5 space-y-1">
                  <li>To provide accurate information when you contact or apply to the House.</li>
                  <li>
                    To keep any non-public information you may receive from the House confidential.
                  </li>
                  <li>
                    To comply with all laws that apply to you when accessing or using the site.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">5. Intellectual property</h2>
                <p>
                  All content on this site — including text, imagery, branding, and layout — is
                  owned or licensed by Venusescort and protected by intellectual property law. You
                  may not copy, reproduce, or adapt any part of the site without prior written
                  permission, other than for personal, non-commercial viewing.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">6. No guarantees</h2>
                <p>
                  While we work to keep information accurate and up to date, the site is provided
                  &quot;as is&quot; without warranties of any kind, whether express or implied. We
                  do not guarantee availability of the site, acceptance into the House, or any
                  particular outcome from your interactions with us.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">7. Limitation of liability</h2>
                <p>
                  To the maximum extent permitted by law, Venusescort and its collaborators shall
                  not be liable for any indirect, incidental, or consequential damages arising from
                  your use of the site. Nothing in these Terms is intended to limit any rights that
                  cannot be excluded under applicable law.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">8. Third‑party links</h2>
                <p>
                  The site may contain links to third‑party websites or services (including social
                  platforms or messaging services). We are not responsible for the content,
                  policies, or practices of those third parties. Their own terms and privacy notices
                  will apply.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">9. Changes to these Terms</h2>
                <p>
                  We may update these Terms from time to time. When we do, we will adjust the date
                  on this page. Continuing to use the site after an update means you agree to the
                  revised Terms.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">10. Contact</h2>
                <p>
                  Questions about these Terms may be directed to us via the channels listed on the
                  Contact page. We aim to respond with the same discretion and care that governs
                  all aspects of the House.
                </p>
              </section>

              <p className="text-noir/60 text-xs mt-6">
                This page is provided for general informational purposes only and does not
                constitute legal advice.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
