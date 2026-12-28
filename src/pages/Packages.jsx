import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { packageCategories, packagesData } from '../data/packagesData';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import BookingCTA from '../components/home/BookingCTA';

export default function Packages() {
  useDocumentTitle(
    'Photography Packages & Custom Quotes',
    'Explore Essential, Signature, and Premium photography and cinematography coverage options from Saurabh Ingle Photography across Akola, Pune, and Nashik.'
  );

  const [activeTab, setActiveTab] = useState(packageCategories[0].id);
  const currentPackages = packagesData[activeTab] || [];

  return (
    <>
      <section className="pt-32 sm:pt-40 pb-24 bg-[#F7F4EF]">
        <Container wide>
          <SectionHeading
            eyebrow="Collections & Investment"
            title="Photography Packages"
            description="Every celebration is unique. Explore our structured starting tiers below and request a custom quote tailored to your dates, events, and deliverables."
            align="center"
            as="h1"
            className="mb-14"
          />

          {/* Service Category Tabs */}
          <div
            role="tablist"
            aria-label="Choose package category"
            className="flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-x-7 gap-y-3 overflow-x-auto no-scrollbar border-b border-[#292522]/12 pb-4 sm:pb-6 mb-12 sm:mb-16 -mx-5 px-5 sm:mx-0 sm:px-0"
          >
            {packageCategories.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(cat.id)}
                  className={`relative shrink-0 whitespace-nowrap pb-2 text-[11px] uppercase tracking-[0.2em] min-h-[40px] inline-flex items-center transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#292522] font-medium'
                      : 'text-[#766B63] hover:text-[#292522]'
                  }`}
                >
                  {cat.label}
                  {isActive && (
                    <motion.span
                      layoutId="packagesTabUnderline"
                      className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#9A8170]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {currentPackages.map((pkg, idx) => (
              <motion.div
                key={`${activeTab}-${pkg.tier}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`flex flex-col p-9 sm:p-11 border transition-all ${
                  pkg.featured
                    ? 'bg-[#1D1B19] text-[#FFFFFF] border-[#1D1B19]'
                    : 'bg-[#FFFFFF] text-[#292522] border-[#292522]/12'
                }`}
              >
                <div className="space-y-3 pb-7 border-b border-current/12">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-[10px] uppercase tracking-[0.26em] font-medium ${
                        pkg.featured ? 'text-[#E8DED2]' : 'text-[#9A8170]'
                      }`}
                    >
                      Collection 0{idx + 1}
                    </span>
                    {pkg.featured && (
                      <span className="text-[9px] uppercase tracking-[0.22em] px-2.5 py-1 border border-[#9A8170] text-[#E8DED2]">
                        Recommended
                      </span>
                    )}
                  </div>
                  <h2 className="font-serif text-4xl font-light">{pkg.tier}</h2>
                  <p
                    className={`text-sm font-light ${
                      pkg.featured ? 'text-[#E8DED2]/75' : 'text-[#766B63]'
                    }`}
                  >
                    {pkg.subtitle}
                  </p>
                </div>

                <div className="py-7 border-b border-current/12">
                  <p
                    className={`font-serif text-2xl font-light ${
                      pkg.featured ? 'text-[#E8DED2]' : 'text-[#292522]'
                    }`}
                  >
                    {pkg.pricingLabel}
                  </p>
                  <p
                    className={`text-xs mt-1 font-light ${
                      pkg.featured ? 'text-[#E8DED2]/60' : 'text-[#766B63]'
                    }`}
                  >
                    Final deliverables &amp; pricing confirmed upon consultation.
                  </p>
                </div>

                <ul className="py-8 space-y-4 flex-1 text-sm font-light">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          pkg.featured ? 'text-[#9A8170]' : 'text-[#9A8170]'
                        }`}
                        strokeWidth={1.6}
                      />
                      <span className={pkg.featured ? 'text-[#F7F4EF]/85' : 'text-[#292522]/85'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  to="/contact"
                  variant={pkg.featured ? 'light' : 'primary'}
                  className="w-full mt-auto"
                >
                  Request a Custom Quote
                </Button>
              </motion.div>
            ))}
          </div>

          <p className="mt-12 text-center text-xs text-[#766B63] max-w-2xl mx-auto leading-relaxed">
            Travel arrangements, additional coverage days, extra photographers or cinematographers,
            and printed heirloom albums can be added to any collection upon enquiry.
          </p>
        </Container>
      </section>

      <BookingCTA
        title="Need a Bespoke Proposal?"
        description="Share your event itinerary and we will prepare a clear, customized coverage plan."
      />
    </>
  );
}
