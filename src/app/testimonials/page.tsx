'use client';

import React, { useState } from 'react';

import {
  Star,
  Play,
  ShieldCheck,
  Quote,
  Instagram,
  ArrowUpRight
} from 'lucide-react';

import SectionHeading from '@/components/SectionHeading';
import VideoModal from '@/components/VideoModal';

import {
  videoTestimonials,
  textTestimonials
} from '@/data/testimonials';

import type { VideoTestimonial } from '@/data/testimonials';

import { useBooking } from '@/components/AppShell';

export default function TestimonialsPage() {

  const { openBooking } = useBooking();

  const [activeVideo, setActiveVideo] =
    useState<VideoTestimonial | null>(null);

  // Duplicate reviews for seamless infinite scrolling
  const scrollingReviews = [
    ...textTestimonials,
    ...textTestimonials
  ];

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">

      {/* ===================================== */}
      {/* PAGE HEADER */}
      {/* ===================================== */}

      <div className="text-center max-w-3xl mx-auto space-y-4">

        <SectionHeading
          badge="Patient Experiences"
          title="Voices of Our Patients"
          subtitle="Discover patient experiences and smile journeys at Glory Speciality Dental Care."
        />

      </div>

      {/* ===================================== */}
      {/* COMBINED TESTIMONIAL SECTION */}
      {/* ===================================== */}

      <section className="space-y-8">

        <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)] gap-6 lg:gap-8 items-stretch">

          {/* ===================================== */}
          {/* LEFT SIDE - VIDEO TESTIMONIAL */}
          {/* ===================================== */}

          <div className="space-y-5 min-w-0">

            {/* Video Section Heading */}

            <div className="flex items-center gap-2">

              <Play className="w-5 h-5 text-[#573011]" />

              <h3 className="font-heading text-xl font-bold text-[#573011]">
                Patient Video Stories
              </h3>

            </div>

            {/* Video Cards */}

            <div className="space-y-5">

              {videoTestimonials.map((video) => (

                <article
                  key={video.id}
                  className="rounded-3xl bg-white border border-[#EAE2DB] shadow-subtle overflow-hidden group hover:shadow-card transition-all duration-300"
                >

                  {/* Video Thumbnail */}

                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    aria-label={`Watch testimonial from ${video.patientName}`}
                    className="relative block w-full aspect-[4/5] overflow-hidden bg-[#573011] text-left cursor-pointer"
                  >

                    {video.thumbnailUrl ? (

                      <img
                        src={video.thumbnailUrl}
                        alt={`Patient testimonial - ${video.patientName}`}
                        className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />

                    ) : (

                      <div className="absolute inset-0 bg-gradient-to-br from-[#9C6A40] via-[#573011] to-[#2E190D] flex items-center justify-center">

                        <Instagram
                          strokeWidth={0.6}
                          className="w-40 h-40 text-white/10"
                        />

                      </div>

                    )}

                    {/* Image Gradient */}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20" />

                    {/* Platform Badge */}

                    <div className="absolute top-4 left-4">

                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-[#573011] text-[11px] font-bold">

                        {video.platform === 'instagram' ? (

                          <>
                            <Instagram className="w-3.5 h-3.5" />
                            Instagram Reel
                          </>

                        ) : (

                          <>
                            <Play className="w-3.5 h-3.5" />
                            Video Story
                          </>

                        )}

                      </span>

                    </div>

                    {/* Play Button */}

                    <div className="absolute inset-0 flex items-center justify-center">

                      <div className="w-16 h-16 rounded-full bg-white/90 text-[#573011] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">

                        <Play className="w-7 h-7 fill-[#573011] translate-x-0.5" />

                      </div>

                    </div>

                    {/* Patient Name Overlay */}

                    <div className="absolute bottom-5 left-5 right-5 text-white">

                      <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-white/75 mb-2">
                        Patient Experience
                      </p>

                      <h4 className="font-heading text-xl font-bold">
                        {video.patientName}
                      </h4>

                      {video.treatment && (

                        <p className="mt-2 text-xs text-white/80 leading-relaxed">
                          {video.treatment}
                        </p>

                      )}

                    </div>

                  </button>

                  {/* Video Card Information */}

                  <div className="p-5 space-y-4">

                    {video.quoteSnippet && (

                      <p className="text-xs sm:text-sm text-[#343A36] italic leading-relaxed line-clamp-3">
                        &ldquo;{video.quoteSnippet}&rdquo;
                      </p>

                    )}

                    {video.doctorInCharge && (

                      <p className="text-[11px] text-[#747B76]">
                        Consultant: {video.doctorInCharge}
                      </p>

                    )}

                    <div className="pt-3 border-t border-[#EAE2DB] flex items-center justify-between gap-3">

                      <button
                        type="button"
                        onClick={() => setActiveVideo(video)}
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#573011] hover:underline"
                      >

                        <Play className="w-3.5 h-3.5" />

                        Watch Story

                      </button>

                      {video.platform === 'instagram' && (

                        <a
                          href={video.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${video.patientName}'s video on Instagram`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#573011] hover:underline"
                        >

                          <Instagram className="w-4 h-4" />

                          Instagram

                          <ArrowUpRight className="w-3 h-3" />

                        </a>

                      )}

                    </div>

                  </div>

                </article>

              ))}

            </div>

          </div>

          {/* ===================================== */}
          {/* RIGHT SIDE - SCROLLING TEXT REVIEWS */}
          {/* ===================================== */}

          <div className="min-w-0 flex flex-col space-y-5">

            {/* Reviews Section Heading */}

            <div className="flex flex-wrap items-center justify-between gap-3">

              <div className="flex items-center gap-2">

                <Quote className="w-5 h-5 text-[#573011]" />

                <h3 className="font-heading text-xl font-bold text-[#573011]">
                  Written Patient Reviews
                </h3>

              </div>

              <span className="text-[11px] font-semibold text-[#747B76]">
                {textTestimonials.length} Patient Reviews
              </span>

            </div>

            {/* Reviews Main Container */}

            <div className="relative flex-1 min-w-0 overflow-hidden rounded-3xl border border-[#EAE2DB] bg-[#F8F8F5] py-8 sm:py-10 flex flex-col justify-center">

              {/* Decorative Heading */}

              <div className="px-6 sm:px-8 mb-8">

                <Quote
                  strokeWidth={1.2}
                  className="w-10 h-10 text-[#573011]/30 mb-4"
                />

                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A77A4B]">
                  Patient Experiences
                </p>

                <h4 className="font-heading text-2xl sm:text-3xl font-bold text-[#573011] mt-2">
                  Every Smile Has a Story.
                </h4>

                <p className="text-xs sm:text-sm text-[#747B76] mt-3 leading-relaxed max-w-md">
                  Discover the experiences shared by patients
                  who have visited Glory Speciality Dental Care.
                </p>

              </div>

              {/* ===================================== */}
              {/* INFINITE HORIZONTAL REVIEW CAROUSEL */}
              {/* ===================================== */}

              <div
                className="glory-reviews-carousel relative w-full overflow-hidden"
                tabIndex={0}
                aria-label="Scrolling patient reviews. Focus to pause."
              >

                {/* Left Gradient Fade */}

                <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-5 sm:w-10 bg-gradient-to-r from-[#F8F8F5] to-transparent z-10" />

                {/* Right Gradient Fade */}

                <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-5 sm:w-10 bg-gradient-to-l from-[#F8F8F5] to-transparent z-10" />

                {/* Moving Review Track */}

                <div className="glory-reviews-track flex w-max items-stretch">

                  {scrollingReviews.map((review, index) => (

                    <article
                      key={`${review.id}-${index}`}
                      aria-hidden={index >= textTestimonials.length}
                      className="glory-review-card w-[260px] sm:w-[290px] xl:w-[310px] shrink-0 bg-white border border-[#EAE2DB] rounded-2xl p-5 sm:p-6 shadow-subtle flex flex-col justify-between min-h-[280px]"
                    >

                      <div className="space-y-4">

                        {/* Star Rating */}

                        <div className="flex items-center justify-between gap-2">

                          <div
                            className="flex gap-0.5"
                            aria-label={`${review.rating} out of 5 stars`}
                          >

                            {Array.from({ length: 5 }).map((_, i) => (

                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'fill-transparent text-gray-300'
                                }`}
                              />

                            ))}

                          </div>

                          {review.verified && (

                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#F5EDE6] text-[#573011] text-[10px] font-semibold">

                              <ShieldCheck className="w-3 h-3" />

                              Verified

                            </span>

                          )}

                        </div>

                        {/* Quote Icon */}

                        <Quote
                          strokeWidth={1.5}
                          className="w-7 h-7 text-[#573011]/25"
                        />

                        {/* Review Text */}

                        <p className="text-xs sm:text-sm text-[#343A36] italic leading-relaxed">
                          &ldquo;{review.review}&rdquo;
                        </p>

                      </div>

                      {/* Patient Details */}

                      <div className="mt-5 pt-4 border-t border-[#EAE2DB]">

                        <div className="flex items-center gap-3">

                          {/* Patient Initial */}

                          <div className="w-10 h-10 shrink-0 rounded-full bg-[#F5EDE6] flex items-center justify-center text-[#573011] font-heading font-bold text-sm">

                            {review.patientName.charAt(0)}

                          </div>

                          <div className="min-w-0">

                            <h5 className="text-xs font-bold text-[#573011]">
                              {review.patientName}
                            </h5>

                            <p className="text-[10px] text-[#747B76] mt-1">
                              {review.location}
                            </p>

                          </div>

                        </div>

                        {review.treatment && (

                          <p className="mt-3 text-[10px] font-medium text-[#A77A4B]">
                            {review.treatment}
                          </p>

                        )}

                        {review.date && (

                          <p className="mt-1 text-[10px] text-[#747B76]">
                            {review.date}
                          </p>

                        )}

                      </div>

                    </article>

                  ))}

                </div>

              </div>

              {/* Bottom Carousel Information */}

              <div className="px-6 sm:px-8 mt-8 flex flex-wrap items-center justify-between gap-3">

                <div className="flex items-center gap-2">

                  <span className="w-2 h-2 rounded-full bg-[#A77A4B]" />

                  <span className="text-[11px] text-[#747B76] font-medium">
                    Patient Feedback
                  </span>

                </div>

                <span className="text-[10px] text-[#747B76]">
                  Hover or focus to pause reviews
                </span>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ===================================== */}
      {/* BOTTOM BOOKING CTA */}
      {/* ===================================== */}

      <div className="rounded-3xl bg-[#573011] text-white p-8 sm:p-12 text-center space-y-4">

        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
          Ready to Write Your Own Smile Story?
        </h3>

        <p className="text-xs sm:text-sm text-[#F5EDE6]/80 max-w-xl mx-auto leading-relaxed">
          Take the next step towards a healthier and more
          confident smile with our specialist dental care team.
        </p>

        <div className="pt-2">

          <button
            type="button"
            onClick={() => openBooking()}
            className="px-8 py-3.5 rounded-full bg-white text-[#573011] hover:bg-[#F5EDE6] font-bold text-xs sm:text-sm shadow-elevated transition-transform hover:scale-105"
          >

            Book a Free Consultation

          </button>

        </div>

      </div>

      {/* ===================================== */}
      {/* VIDEO MODAL */}
      {/* ===================================== */}

      <VideoModal
        testimonial={activeVideo}
        onClose={() => setActiveVideo(null)}
      />

      {/* ===================================== */}
      {/* SLOW INFINITE CAROUSEL ANIMATION */}
      {/* ===================================== */}

      <style jsx>{`

        /* Desktop scrolling speed */

        .glory-reviews-track {
          animation-name: glorySlowReviewScroll !important;
          animation-duration: 360s !important;
          animation-timing-function: linear !important;
          animation-iteration-count: infinite !important;
          animation-direction: normal !important;
          animation-play-state: running !important;
          will-change: transform;
        }

        /* Review card spacing */

        .glory-review-card {
          margin-right: 20px;
        }

        /* Pause animation on hover or keyboard focus */

        .glory-reviews-carousel:hover .glory-reviews-track,
        .glory-reviews-carousel:focus-within .glory-reviews-track {
          animation-play-state: paused !important;
        }

        /* Seamless infinite horizontal animation */

        @keyframes glorySlowReviewScroll {

          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }

        }

        /* Mobile scrolling speed */

        @media (max-width: 640px) {

          .glory-reviews-track {
            animation-duration: 320s !important;
          }

        }

        /* Reduced motion accessibility */

        @media (prefers-reduced-motion: reduce) {

          .glory-reviews-track {
            animation: none !important;
            will-change: auto;
          }

          .glory-reviews-carousel {
            overflow-x: auto;
          }

        }

      `}</style>

    </div>
  );
}