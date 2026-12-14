import { Helmet } from 'react-helmet-async';

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-14 min-h-screen bg-cream-50">
      <Helmet>
        <title>Privacy Policy — Venusescort</title>
        <meta name="description" content="How Venusescort collects, uses, and protects personal data." />
      </Helmet>
      <section className="py-16 px-4">
        <div className="max-w-[1600px] mx-auto">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl sm:text-5xl text-noir mb-10">Privacy Policy</h1>
            <p className="text-noir/70 text-sm mb-8">
              This Privacy Policy describes how Venusescort (the &quot;House&quot;, &quot;we&quot;,
              &quot;us&quot;) collects, uses, and protects personal information in connection with
              our website and services. It is written in clear language, while remaining
              respectful of the privacy and safety of the muses and guests of the House.
            </p>

            <div className="space-y-10 text-noir/80 leading-relaxed text-sm sm:text-base">
              <section>
                <h2 className="font-serif text-xl text-noir mb-3">1. Data we collect</h2>
                <p className="mb-3">
                  We collect only the information that is necessary to operate a discreet,
                  standards-based service. The data we may collect includes:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Contact details you share with us (such as name and email address).</li>
                  <li>
                    Communication details you choose to provide when applying, contacting us, or
                    subscribing to updates.
                  </li>
                  <li>
                    Technical information such as IP address, browser type, and basic analytics to
                    understand how the site is used.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">2. How we use your information</h2>
                <p className="mb-3">
                  We use personal information only for specific, legitimate purposes connected to
                  the House, including:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Responding to enquiries and contact requests.</li>
                  <li>Reviewing applications to the House.</li>
                  <li>Sending carefully selected updates if you choose to subscribe.</li>
                  <li>
                    Maintaining the security, performance, and integrity of the website and
                    services.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">3. Legal basis</h2>
                <p>
                  Where data protection law applies, we rely on one or more of the following legal
                  bases: your consent, our legitimate interest in operating a safe and discreet
                  service, and (where relevant) the necessity to perform a contract with you.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">4. Data sharing</h2>
                <p className="mb-3">
                  We do not sell personal data. We may share limited information with trusted
                  service providers who support our operations (for example, secure hosting or
                  email delivery), always under appropriate confidentiality and data-protection
                  obligations.
                </p>
                <p>
                  We may also disclose information where required by law, or where it is necessary
                  to protect our rights, the safety of our muses and guests, or the integrity of
                  the House.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">5. International considerations</h2>
                <p>
                  Our muses and guests may be located in different countries. If data is transferred
                  across borders, we take reasonable steps to ensure that an appropriate level of
                  protection is in place, consistent with applicable law.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">6. Data retention</h2>
                <p>
                  We retain personal information only for as long as necessary to fulfil the
                  purposes described in this Policy, or as required by law. When information is no
                  longer needed, we delete it or anonymise it in a secure manner.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">7. Your choices &amp; rights</h2>
                <p className="mb-3">
                  Depending on your location, you may have rights such as accessing, correcting, or
                  deleting your personal data, or objecting to certain uses. We honour reasonable
                  requests, subject to any legal obligations we may have.
                </p>
                <p>
                  To exercise any of these rights, or to ask a question about privacy at
                  Venusescort, please contact us using the channels listed on the Contact page.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">8. Security</h2>
                <p>
                  We take reasonable technical and organisational measures to protect personal data
                  against loss, misuse, or unauthorised access. No digital system is ever entirely
                  without risk, but our standards require us to handle data with care and discretion.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">9. Updates to this Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time to reflect changes in law or
                  in how the House operates. When we do, we will update the date below. Continued
                  use of the site after an update means you accept the revised Policy.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl text-noir mb-3">10. Contact</h2>
                <p>
                  If you have questions about this Policy or how we handle personal data, please
                  reach out to us via the contact channels listed on the site. Discretion and
                  respect remain central to every interaction with the House.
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

