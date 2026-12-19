
'use client';

import React, { useEffect } from 'react';
import {
  X,
  Play,
  Instagram,
  ExternalLink,
  Quote
} from 'lucide-react';

import type { VideoTestimonial } from '@/data/testimonials';

interface VideoModalProps {
  testimonial: VideoTestimonial | null;
  onClose: () => void;
}

export default function VideoModal({
  testimonial,
  onClose
}: VideoModalProps) {

  // Prevent background scrolling and handle Escape key
  useEffect(() => {
    if (!testimonial) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [testimonial, onClose]);

  if (!testimonial) return null;

  // Detect video platform
  const isInstagram = testimonial.platform === 'instagram';
  const isYoutube = testimonial.platform === 'youtube';
  const isLocal = testimonial.platform === 'local';

  // Generate Instagram embed URL
  const instagramMatch = testimonial.videoUrl.match(
    /instagram\.com\/(reel|p|tv)\/([a-zA-Z0-9_-]+)/
  );

  const instagramEmbedUrl = instagramMatch
    ? `https://www.instagram.com/${instagramMatch[1]}/${instagramMatch[2]}/embed/`
    : '';

  // Generate YouTube embed URL
  const youtubeMatch = testimonial.videoUrl.match(
    /(?:youtube(?:-nocookie)?\.com\/embed\/|youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/
  );

  const youtubeEmbedUrl = youtubeMatch
    ? `https://www.youtube-nocookie.com/embed/${youtubeMatch[1]}?autoplay=1&rel=0`
    : '';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Patient testimonial - ${testimonial.patientName}`}
    >

      <div
        className="relative w-full max-w-xl max-h-[92dvh] overflow-y-auto bg-white rounded-3xl border border-[#EAE2DB] shadow-elevated animate-in zoom-in-95 duration-200"
        onClick={(event) => event.stopPropagation()}
      >

        {/* Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 py-4 bg-white border-b border-[#EAE2DB]">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-full bg-[#F5EDE6] text-[#573011] flex items-center justify-center">

              {isInstagram ? (
                <Instagram className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5" />
              )}

            </div>

            <div>

              <h4 className="font-heading text-sm font-bold text-[#573011]">
                Patient Video Story
              </h4>

              <p className="text-[11px] text-[#747B76]">
                Glory Speciality Dental Care
              </p>

            </div>

          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video testimonial"
            className="w-9 h-9 rounded-full bg-[#F5EDE6] text-[#573011] flex items-center justify-center hover:bg-[#573011] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

        </div>

        {/* Video Player Container */}
        <div className="relative w-full bg-[#F8F8F5]">

          {/* Instagram Reel Player */}
          {isInstagram && instagramEmbedUrl ? (

            <div className="flex justify-center w-full">

              <iframe
                key={testimonial.id}
                src={instagramEmbedUrl}
                title={`Instagram Reel - ${testimonial.patientName}`}
                className="w-full max-w-[540px] h-[560px] sm:h-[650px] border-0 bg-white"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />

            </div>

          ) : isYoutube && youtubeEmbedUrl ? (

            /* YouTube Player */
            <div className="relative aspect-video w-full bg-black">

              <iframe
                key={testimonial.id}
                src={youtubeEmbedUrl}
                title={`YouTube testimonial - ${testimonial.patientName}`}
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

            </div>

          ) : isLocal ? (

            /* Local MP4 Video Player */
            <video
              key={testimonial.id}
              src={testimonial.videoUrl}
              poster={testimonial.thumbnailUrl || undefined}
              controls
              autoPlay
              playsInline
              className="w-full max-h-[65vh] bg-black"
            />

          ) : (

            /* Video Unavailable */
            <div className="aspect-video flex flex-col items-center justify-center gap-3 p-6 text-[#573011]">

              <Play className="w-10 h-10" />

              <p className="text-sm font-medium">
                Video preview unavailable
              </p>

              <p className="text-xs text-[#747B76]">
                Please open the original video below.
              </p>

            </div>

          )}

        </div>

        {/* Patient Details */}
        <div className="p-5 sm:p-8 space-y-5">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE2DB] pb-4">

            <div>

              <h4 className="font-heading text-lg font-bold text-[#573011]">
                {testimonial.patientName}
              </h4>

              {testimonial.doctorInCharge && (

                <p className="mt-1 text-xs text-[#747B76]">
                  Supervised by {testimonial.doctorInCharge}
                </p>

              )}

            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5EDE6] text-xs font-semibold text-[#573011]">

              {isInstagram ? (
                <Instagram className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}

              {isInstagram
                ? 'Instagram Testimonial'
                : 'Patient Video Story'}

            </span>

          </div>

          {/* Treatment Information */}
          {testimonial.treatment && (

            <div className="space-y-2">

              <h5 className="text-xs font-semibold uppercase tracking-wider text-[#747B76]">
                Treatment Experience
              </h5>

              <p className="text-sm font-semibold text-[#573011]">
                {testimonial.treatment}
              </p>

            </div>

          )}

          {/* Patient Experience */}
          {testimonial.fullQuote && (

            <div className="space-y-2">

              <h5 className="text-xs font-semibold uppercase tracking-wider text-[#747B76]">
                Patient Experience
              </h5>

              <div className="bg-[#F8F8F5] p-4 rounded-2xl border border-[#EAE2DB] space-y-2">

                <Quote className="w-5 h-5 text-[#573011]" />

                <p className="text-xs sm:text-sm text-[#343A36] leading-relaxed italic">
                  &ldquo;{testimonial.fullQuote}&rdquo;
                </p>

              </div>

            </div>

          )}

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">

            {/* Original Video Link */}
            <a
              href={testimonial.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#573011] hover:underline"
            >

              {isInstagram && (
                <Instagram className="w-4 h-4" />
              )}

              {isInstagram
                ? 'Watch on Instagram'
                : isYoutube
                  ? 'Watch on YouTube'
                  : 'Open Original Video'}

              <ExternalLink className="w-3.5 h-3.5" />

            </a>

            {/* Close Story */}
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-[#573011] text-white text-xs font-semibold hover:bg-[#75451E] transition-colors"
            >
              Close Story
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
