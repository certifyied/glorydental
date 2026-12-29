'use client';

import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { priceList as treatmentList, treatmentPackages } from '@/data/pricing';
import { useBooking } from '@/components/AppShell';

export default function PackagesPage() {
  const { openBooking } = useBooking();

  const [selectedCategory, setSelectedCategory] =
    useState<string>('All');

  const categories = [
    'All',
    'Diagnostic & Preventive',
    'Restorative & Endodontics',
    'Cosmetic & Veneers',
    'Orthodontics',
    'Implants & Surgery',
    'Paediatric & Growth',
  ];

  const filteredTreatments =
    selectedCategory === 'All'
      ? treatmentList
      : treatmentList.filter(
          (item) => item.category === selectedCategory
        );

  return (
    <div className="py-12 sm:py-16 pb-28 lg:pb-16 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">

      {/* ========================================== */}
      {/* PAGE HEADER */}
      {/* ========================================== */}

      <div className="text-center max-w-3xl mx-auto space-y-4 animate-text-in">

        {/* <SectionHeading
          title="Personalised Dental Care Packages"
          subtitle="Discover comprehensive dental care options designed around your individual oral health needs, comfort and long-term smile goals."
        /> */}

      </div>

      {/* ========================================== */}
      {/* SPECIALIST TREATMENT PACKAGES */}
      {/* ========================================== */}

      {treatmentPackages.length > 0 && (

        <section className="space-y-6 animate-spring-in">

          <SectionHeading
            title="Specialist Treatment Packages"
            subtitle="Explore personalised treatment packages designed to support your dental health journey through specialist care and appropriate follow-up."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">

            {treatmentPackages.map((pkg) => (

              <article
                key={pkg.id}
                className="rounded-3xl bg-white border border-[#EAE2DB] shadow-subtle p-6 sm:p-8 flex flex-col justify-between hover:shadow-card hover:border-[#573011] hover:-translate-y-1 transition-all duration-300 spring-ease"
              >

                <div className="space-y-4">

                  {/* Package Badge */}

                  <div className="flex items-center justify-between gap-2">

                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#573011] bg-[#F5EDE6] px-3 py-1 rounded-full">

                      {pkg.badge}

                    </span>

                  </div>

                  {/* Package Name */}

                  <h4 className="font-heading text-lg font-bold text-[#573011]">

                    {pkg.name}

                  </h4>

                  {/* Package Description */}

                  <p className="text-xs text-[#747B76] leading-relaxed">

                    {pkg.description}

                  </p>

                  {/* Package Inclusions */}

                  <div className="pt-2 border-t border-[#EAE2DB] space-y-2">

                    <span className="text-xs font-bold text-[#573011] block">

                      What's Included:

                    </span>

                    <ul className="space-y-1.5 text-xs text-[#343A36]">

                      {pkg.inclusions.map((inc, i) => (

                        <li
                          key={i}
                          className="flex items-start gap-2"
                        >

                          <CheckCircle2 className="w-3.5 h-3.5 text-[#573011] shrink-0 mt-0.5" />

                          <span>{inc}</span>

                        </li>

                      ))}

                    </ul>

                  </div>

                </div>

                {/* Package Consultation Button */}

                <div className="pt-6 mt-4 border-t border-[#EAE2DB]">

                  <button
                    type="button"
                    onClick={() =>
                      openBooking(undefined, pkg.name)
                    }
                    className="w-full py-2.5 rounded-full bg-[#573011] hover:opacity-90 text-white text-xs font-bold shadow-subtle transition-all duration-300 spring-ease active:scale-95"
                  >

                    Book Package Consultation

                  </button>

                </div>

              </article>

            ))}

          </div>

        </section>

      )}

      {/* ========================================== */}
      {/* DENTAL TREATMENT OPTIONS */}
      {/* ========================================== */}

      <section className="bg-white rounded-3xl border border-[#EAE2DB] shadow-card p-5 sm:p-10 space-y-6">

        <div className="space-y-4">

          {/* Section Heading */}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">

            <div>

              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#573011]">

                Explore Our Treatment Options

              </h3>

              <p className="text-xs text-[#747B76] mt-1">

                Discover {treatmentList.length} specialised
                dental procedures and personalised care options.

              </p>

            </div>

            <span className="text-[11px] font-medium text-[#747B76] sm:hidden">

              Swipe filters →

            </span>

          </div>

          {/* ========================================== */}
          {/* CATEGORY FILTERS */}
          {/* ========================================== */}

          <div className="relative">

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1.5 px-1 bg-[#FAF5F0] rounded-2xl border border-[#EAE2DB]">

              {categories.map((cat) => {

                const isActive = selectedCategory === cat;

                return (

                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(cat)}
                    className={`shrink-0 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-300 spring-ease ${
                      isActive
                        ? 'bg-[#573011] text-white shadow-sm scale-[1.03]'
                        : 'text-[#343A36] hover:bg-white hover:text-[#573011]'
                    }`}
                  >

                    {cat}

                  </button>

                );

              })}

            </div>

          </div>

        </div>

        {/* ========================================== */}
        {/* FILTERED TREATMENTS */}
        {/* ========================================== */}

        <div
          key={selectedCategory}
          className="animate-spring-in"
        >

          {/* ========================================== */}
          {/* MOBILE CARD VIEW */}
          {/* ========================================== */}

          <div className="md:hidden space-y-3">

            {filteredTreatments.map((item) => (

              <article
                key={item.treatment}
                className="p-4 rounded-2xl bg-[#FAF5F0] border border-[#EAE2DB] space-y-3 transition-all duration-300 spring-ease"
              >

                {/* Treatment Name */}

                <h4 className="font-heading font-bold text-sm text-[#573011] leading-snug">

                  {item.treatment}

                </h4>

                {/* Treatment Description */}

                <p className="text-xs text-[#747B76] leading-relaxed">

                  {item.notes}

                </p>

                {/* Category */}

                <div className="flex flex-wrap items-center gap-2">

                  <span className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-white text-[#573011] border border-[#EAE2DB]">

                    {item.category}

                  </span>

                </div>

                {/* Enquiry Button */}

                <div className="pt-3 border-t border-[#EAE2DB]/70">

                  <button
                    type="button"
                    onClick={() =>
                      openBooking(undefined, item.treatment)
                    }
                    className="w-full py-2.5 rounded-full bg-[#573011] text-white text-xs font-bold hover:opacity-90 transition-all duration-300"
                  >

                    Enquire Now

                  </button>

                </div>

              </article>

            ))}

          </div>

          {/* ========================================== */}
          {/* DESKTOP TABLE VIEW */}
          {/* ========================================== */}

          <div className="hidden md:block overflow-x-auto">

            <table className="w-full text-left text-xs sm:text-sm">

              <thead>

                <tr className="border-b border-[#EAE2DB] text-[#747B76] uppercase tracking-wider text-[11px] font-semibold">

                  <th className="py-3 px-4">

                    Dental Treatment

                  </th>

                  <th className="py-3 px-4">

                    Category

                  </th>

                  <th className="py-3 px-4">

                    Treatment Information

                  </th>

                  <th className="py-3 px-4 text-right">

                    Consultation

                  </th>

                </tr>

              </thead>

              <tbody className="divide-y divide-[#EAE2DB]/60">

                {filteredTreatments.map((item) => (

                  <tr
                    key={item.treatment}
                    className="hover:bg-[#F8F8F5] transition-colors"
                  >

                    {/* Treatment Name */}

                    <td className="py-4 px-4 font-semibold text-[#573011]">

                      {item.treatment}

                    </td>

                    {/* Treatment Category */}

                    <td className="py-4 px-4 text-xs text-[#747B76]">

                      <span className="px-2.5 py-1 rounded-md bg-[#F5EDE6] text-[#573011] whitespace-nowrap">

                        {item.category}

                      </span>

                    </td>

                    {/* Treatment Information */}

                    <td className="py-4 px-4 text-xs text-[#747B76] leading-relaxed">

                      {item.notes}

                    </td>

                    {/* Enquiry Button */}

                    <td className="py-4 px-4 text-right whitespace-nowrap">

                      <button
                        type="button"
                        onClick={() =>
                          openBooking(undefined, item.treatment)
                        }
                        className="px-4 py-2 rounded-full bg-[#F5EDE6] text-xs font-semibold text-[#573011] hover:bg-[#573011] hover:text-white transition-all duration-300"
                      >

                        Enquire Now →

                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* Empty Category State */}

          {filteredTreatments.length === 0 && (

            <div className="py-12 text-center">

              <p className="text-sm text-[#747B76]">

                No treatments available in this category.

              </p>

              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="mt-4 text-xs font-bold text-[#573011] hover:underline"
              >

                View All Treatments

              </button>

            </div>

          )}

        </div>

        {/* ========================================== */}
        {/* PERSONALISED CARE INFORMATION */}
        {/* ========================================== */}

        <div className="p-5 rounded-2xl bg-[#F8F8F5] border border-[#EAE2DB] space-y-2">

          <h4 className="text-xs font-bold text-[#573011]">

            Personalised Treatment Planning

          </h4>

          <p className="text-[11px] text-[#747B76] leading-relaxed">

            Every smile is unique. Our dental specialists
            recommend suitable treatment options following
            an individual clinical assessment. Package
            inclusions and treatment plans are discussed
            with each patient before treatment begins.

          </p>

        </div>

      </section>

      {/* ========================================== */}
      {/* BOTTOM CONSULTATION CTA */}
      {/* ========================================== */}

      <section className="rounded-3xl bg-[#573011] text-white p-8 sm:p-12 text-center space-y-4">

        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">

          Find the Right Dental Care Package for You

        </h3>

        <p className="text-xs sm:text-sm text-[#F5EDE6]/85 max-w-xl mx-auto leading-relaxed">

          Take the first step towards a healthier and more
          confident smile. Schedule a consultation with our
          specialist dental care team to explore personalised
          treatment options suited to your needs.

        </p>

        <div className="pt-2">

          <button
            type="button"
            onClick={() => openBooking()}
            className="px-8 py-3.5 rounded-full bg-white text-[#573011] hover:bg-[#F5EDE6] font-bold text-xs sm:text-sm shadow-elevated transition-transform duration-300 spring-ease hover:scale-105"
          >

            Schedule My Consultation

          </button>

        </div>

      </section>

    </div>
  );
}