
export interface VideoTestimonial {
  id: string;
  patientName: string;
  treatment: string;
  duration: string;
  platform: 'instagram' | 'youtube' | 'local';
  thumbnailUrl: string;
  videoUrl: string;
  quoteSnippet: string;
  fullQuote: string;
  doctorInCharge: string;
}

export interface TextTestimonial {
  id: string;
  patientName: string;
  location: string;
  treatment: string;
  rating: number;
  review: string;
  date: string;
  verified: boolean;
}

// ==========================================
// VIDEO PATIENT TESTIMONIALS
// ==========================================

export const videoTestimonials: VideoTestimonial[] = [
  {
    id: 'video-1',
    patientName: 'Mr. Gireeshan.K',
    treatment: 'Invisalign Clear Aligners & Whitening',
    duration: 'Instagram Reel',
    platform: 'instagram',
    thumbnailUrl: '/images/testimonials/gireeshan.png',
    videoUrl: 'https://www.instagram.com/reel/Dbva--LzZKc/',
    quoteSnippet: 'I was hesitant about adult braces at 32. Dr. Sneha made the entire aligner process completely invisible and effortless.',
    fullQuote: 'As a corporate communications trainer, my smile is on display every single day. I avoided orthodontic treatment for years because the thought of metal brackets was terrifying. Dr. Sneha Menon and the team at Glory Speciality Dental Care were a revelation. From the 3D scan where I saw my future smile on a screen, to having zero food restrictions with Invisalign, the experience was world-class. My teeth are perfectly straight and radiant, and nobody even realized I was wearing aligners!',
    doctorInCharge: 'Dr. Sneha Menon, MDS'
  }
];

// ==========================================
// WRITTEN PATIENT TESTIMONIALS
// ==========================================

export const textTestimonials: TextTestimonial[] = [
  {
    id: 'text-1',
    patientName: 'Sunita Radhakrishnan',
    location: 'Thiruvananthapuram / Karyavattom',
    treatment: 'Microscope Root Canal & Ceramic Onlay',
    rating: 5,
    review: 'Dr. Jithu Joseph is an absolute master of his craft. The clinic is equipped with the kind of magnification microscopes and hospital-level sterilization you only read about in European centers. Completely painless and transparent billing.',
    date: 'October 2026',
    verified: true
  },
  {
    id: 'text-2',
    patientName: 'Rohan Mehra',
    location: 'Thiruvananthapuram / Kazhakootam',
    treatment: 'Invisalign Comprehensive',
    rating: 5,
    review: 'Transformed my crowded smile in just 10 months. Dr. Madav Chandran is meticulous about dental biomechanics and facial harmony. The clinic staff is courteous, appointments start strictly on time, and there are zero hidden charges.',
    date: 'September 2026',
    verified: true
  },
  {
    id: 'text-3',
    patientName: 'Deepa Srinivas',
    location: 'Thiruvananthapuram / Sreekaryam',
    treatment: 'Paediatric Preventive Care & Sealants',
    rating: 5,
    review: 'The specialist team is wonderful with children! My 5-year-old daughter was previously anxious at another clinic, but here they spent time calmly showing her everything before doing anything. Now my daughter proudly brushes twice daily.',
    date: 'August 2026',
    verified: true
  },
  {
    id: 'text-4',
    patientName: 'Capt. Vivek Joshi',
    location: 'Thiruvananthapuram / Pattom',
    treatment: 'Guided Dental Implant Placement',
    rating: 5,
    review: 'Dr. Dixit Raj placed an immediate implant with exceptional care. Zero swelling, zero post-op pain, and the crown looked so natural my wife could not tell which tooth was replaced. Exceptional surgical precision.',
    date: 'November 2026',
    verified: true
  },
  {
    id: 'text-5',
    patientName: 'Ananya Pillai',
    location: 'Thiruvananthapuram / Ulloor',
    treatment: 'Swiss EMS Guided Biofilm Therapy',
    rating: 5,
    review: 'I have severe dental hypersensitivity and usually dread routine cleanings. The warm water AirFlow technology at Glory Dental changed everything. Warm, soothing, completely pain-free, and my teeth felt like silk afterwards.',
    date: 'October 2026',
    verified: true
  }
];
