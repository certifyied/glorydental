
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
// WRITTEN PATIENT TESTIMONIALS - GOOGLE REVIEWS
// ==========================================

export const textTestimonials: TextTestimonial[] = [
  {
    id: 'text-1',
    patientName: 'Renitha R Nair',
    location: 'Google Reviews',
    treatment: 'Child Dental Care',
    rating: 5,
    review:
      'As a parent, nothing matters more than seeing your child feel safe, comfortable, and well cared for, especially when it comes to medical treatment. We had such a wonderful experience at Glory Dental Clinic during my daughter’s dental …',
    date: '2 weeks ago',
    verified: false
  },
  {
    id: 'text-2',
    patientName: 'Tina Tom',
    location: 'Google Reviews',
    treatment: 'Dental Care',
    rating: 5,
    review:
      'We have always had a great experience at Glory Dental with Dr Joseph. Staff were welcoming, interiors are well maintained and above all, the clinician was excellently skilled and I really appreciate the effort he took to work late into the …',
    date: 'a month ago',
    verified: false
  },
  {
    id: 'text-3',
    patientName: 'Geethu Sumesh',
    location: 'Google Local Guide',
    treatment: 'Complete Dental Treatment',
    rating: 5,
    review:
      'We had a very good experience at Glory Speciality Dental Care for my father’s complete dental treatment. The entire process was handled with great care, professionalism, and expertise. …',
    date: '4 months ago',
    verified: false
  },
  {
    id: 'text-4',
    patientName: 'ADITHYA A',
    location: 'Google Reviews',
    treatment: 'General Dental Care',
    rating: 5,
    review:
      'Glory speciality dental care is one of the best clinic you could find in Trivandrum.. Dr Jithin Joseph is a fantastic Dentist. He will make you feel at ease and you can tell him any concerns about your teeth. All the staffs were really …',
    date: '5 months ago',
    verified: false
  },
  {
    id: 'text-5',
    patientName: 'Harris Chacko',
    location: 'Google Reviews',
    treatment: 'Dental Care',
    rating: 5,
    review:
      'I had an excellent experience at Glory Dental Care. Dr Jithu Joseph and team are highly skilled, friendly and prompt. Would highly recommend for all dental work.',
    date: 'a month ago',
    verified: false
  },
  {
    id: 'text-6',
    patientName: 'Fabio Binu Koshy',
    location: 'Google Reviews',
    treatment: 'Root Canal Treatment',
    rating: 5,
    review:
      'Excellent experience getting a root canal done by Dr. Jithu Joseph at Glory Speciality Dental Care. Minimal discomfort, zero wait time, and top-notch hygiene standards. Dr. Jithu and the staff were warm, professional, and thorough. Highly recommended!',
    date: '4 months ago',
    verified: false
  },
    {
    id: 'text-7',
    patientName: 'Bindhu sajeev',
    location: 'Google Reviews',
    treatment: 'Dental Scaling',
    rating: 5,
    review:
      'I had a very good experience with the scaling treatment. The doctor was very friendly and explained everything clearly. The staff were also very caring and supportive. Highly recommended👍 …',
    date: 'a month ago',
    verified: false
  },
  {
    id: 'text-8',
    patientName: 'Anish C.G',
    location: 'Google Reviews',
    treatment: 'Dental Care',
    rating: 5,
    review:
      'Excellent clinic with friendly and professional staff. The treatment was handled with great care, and I had a very comfortable experience from start to finish.',
    date: '4 months ago',
    verified: false
  },
    {
    id: 'text-9',
    patientName: 'Prathyu',
    location: 'Google Local Guide',
    treatment: 'Dental Braces & Root Canal Treatment',
    rating: 5,
    review:
      'I recently completed my dental braces (tooth alignment) and root canal treatment at Glory Speciality Dental Care, and I had a very good experience. My braces treatment was done by Dr. Madhav Chandran, who is highly skilled and very patient …',
    date: '7 months ago',
    verified: false
  },
  {
    id: 'text-10',
    patientName: 'Alister Bose',
    location: 'Google Reviews',
    treatment: 'Root Canal Treatment',
    rating: 5,
    review:
      'Did root canal for my son. It was really good experience. Doctors are friendly and explain the condition in detail. Very positive environment.',
    date: '5 months ago',
    verified: false
  },
  {
    id: 'text-11',
    patientName: 'Vishal Francis',
    location: 'Google Local Guide',
    treatment: 'Dental Care',
    rating: 5,
    review:
      'Excellent and advanced treatment. Very professional approach. Doctor Jithu Joseph is very friendly and explains the treatment method in detail.',
    date: 'a month ago',
    verified: false
  },
  {
    id: 'text-12',
    patientName: 'Aaron Deryl',
    location: 'Google Local Guide',
    treatment: 'Dental Cleaning',
    rating: 5,
    review:
      'I came for a dental cleanup. Very clean and calm ambience. Was managed by Dr Anju. Very professional dentist and I had a great experience. I wish her and the clinic all the best. Thanks',
    date: '6 months ago',
    verified: false
  },
  {
    id: 'text-13',
    patientName: 'Sasidharan Kochuvelu',
    location: 'Google Local Guide',
    treatment: 'General Dental Care',
    rating: 5,
    review:
      'Experienced staff, polite behavior and very punctual. Modern amenities provided and any situation well handled and meticulously executed. Very appropriate site for a visit for an extremely satisfactory service.',
    date: 'Edited 2 months ago',
    verified: false
  },
  {
    id: 'text-14',
    patientName: 'Bindu Abraham',
    location: 'Google Local Guide',
    treatment: 'Dental Care',
    rating: 5,
    review:
      "A professionally run place. I had taken treatment under both Dr.Jithu and Dr. Dixit. Their knowledge, treatment modalities and best of all their empathetic approach is the best I've seen. …",
    date: '9 months ago',
    verified: false
  },
  {
    id: 'text-15',
    patientName: 'Anna Mary Theresa',
    location: 'Google Reviews',
    treatment: 'Root Canal Treatment',
    rating: 5,
    review:
      'Had a root canal done here and it was a smooth experience. The dentist was friendly and professional, and explained the procedure and preventive care clearly. There was minimal waiting time and the treatment started right on schedule. Very satisfied with the care and service. Would definitely recommend.',
    date: '11 months ago',
    verified: false
  }
];
