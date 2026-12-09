export const DEFAULT_CONFIG = {
  name: 'RATNAS Bridal Collections',
  city: 'Tiruchirappalli',
  niche: 'bridal',
  phone: '91[YOUR_AGENCY_WHATSAPP_NUMBER]',
};

export const NICHE_PRESETS = {
  salon: {
    key: 'salon',
    label: 'Luxury Salon & Spa',
    badge: 'Luxury Hair, Skin & Scalp Atelier',
    theme: {
      pageBg: 'bg-[#11100E] text-[#F5EFE6]',
      surfaceBg: 'bg-[#181613]',
      cardBg: 'bg-[#1F1C18]',
      border: 'border-[#332C22]',
      accentBg: 'bg-[#C9A46A]',
      accentHover: 'hover:bg-[#D6B57E]',
      accentButton:
        'bg-gradient-to-r from-[#D5B278] to-[#B78B4B] text-[#14110E] hover:from-[#E0C08B] hover:to-[#C59755]',
      accentText: 'text-[#D6B276]',
      accentSoftBg: 'bg-[#2A2319]',
      accentSoftText: 'text-[#E3C593]',
      heroOverlay: 'from-[#11100E]/90 via-[#11100E]/35 to-transparent',
      badgeBg: 'bg-[#241E16] text-[#E3C593] border-[#423524]',
      monogramBg: 'bg-gradient-to-br from-[#DFC08A] to-[#9A7138] text-[#14110E]',
      footerBg: 'bg-[#0A0908] text-[#EFE6D8]',
      ctaRing: 'focus-visible:ring-[#D6B276]',
      heroGlow:
        'bg-[radial-gradient(circle_at_top_right,rgba(201,164,106,0.18),transparent_55%)]',
    },
    navLinks: [
      { label: 'Rituals', href: '#services' },
      { label: 'Atelier & Hours', href: '#showcase' },
      { label: 'Reviews', href: '#reviews' },
    ],
    hero: {
      eyebrow: (city) => `Flagship Hair, Skin & Scalp Atelier • ${city}`,
      headline: (name, city) =>
        `${name} — Elevated Hair & Aesthetic Salon in ${city}`,
      subheadline: (name, city) =>
        `Precision designer haircuts, dimensional balayage, Japanese head-spa rituals, and luxury skin aesthetics in a calm private lounge across ${city}.`,
      primaryCta: 'Book Salon Appointment on WhatsApp',
      secondaryCta: 'Explore Rituals & Slots',
      heroImage:
        'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
      heroImageAlt: 'Luxury modern hair salon lounge with backlit mirrors and styling chairs',
      floatingStat: {
        value: '4.9 ★',
        label: (city) => `1,400+ Luxury Appointments in ${city}`,
      },
      highlights: [
        'Senior Creative Stylists',
        'Japanese Head-Spa Suite',
        'Instant WhatsApp Slot Booking',
      ],
    },
    servicesSection: {
      eyebrow: 'Curated Salon Menu',
      title: (name, city) => `Signature Rituals at ${name}, ${city}`,
      subtitle:
        'Every appointment begins with a 1-on-1 hair & scalp diagnosis using ammonia-free, salon-exclusive botanical formulations.',
      ctaLabel: 'Book Appointment / Enquire on WhatsApp',
      items: [
        {
          id: 'couture-cut-blowout',
          tag: 'Signature Cut',
          title: 'Designer Haircut & Silk Blowout',
          price: '₹1,800 onwards',
          description: (city) =>
            `Face-framing architectural haircut in ${city} paired with clarifying scalp wash, deep moisture mask, and mirror-shine blowout.`,
          features: [
            '1-on-1 Face Geometry Consultation',
            'Sulfate-Free Detox & Steam Mask',
            'Long-Lasting Couture Blowdry Finish',
          ],
        },
        {
          id: 'balayage-olaplex',
          tag: 'Color Atelier',
          title: 'Balayage, Gloss & Bond Repair',
          price: '₹5,500 onwards',
          description: (city) =>
            `Seamless sun-lit balayage, rich espresso brunettes, and ammonia-free root touch-ups protected by bond-building care in ${city}.`,
          features: [
            'Ammonia-Free Dimensional Gloss',
            'Olaplex / Bond-Shield Protection',
            'Custom Tone Maintenance Plan',
          ],
        },
        {
          id: 'headspa-hydra',
          tag: 'Wellness Lounge',
          title: 'Japanese Head Spa & Hydra Facial',
          price: '₹3,200 onwards',
          description: (city) =>
            `Warm micro-mist scalp therapy, tension-melting neck massage, and medical-grade glow facial for total renewal in ${city}.`,
          features: [
            'Micro-Camera Scalp Analysis',
            'Waterfall Mist & Acupressure Ritual',
            'Zero-Downtime Glass-Skin Facial',
          ],
        },
      ],
    },
    showcaseSection: {
      type: 'salon-atelier',
      eyebrow: 'Inside The Atelier',
      title: (name, city) => `The ${name} Lounge Experience in ${city}`,
      subtitle: (city) =>
        `Private styling stations, quiet head-spa suites, and effortless same-day WhatsApp scheduling across ${city}.`,
      ctaLabel: 'Lock Your Salon Slot on WhatsApp',
      items: [
        {
          title: 'Editorial Cuts & Styling',
          caption: 'Precision layering, signature waves & effortless daily texture',
          image:
            'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
          alt: 'Senior stylist crafting a luxury haircut and blowout',
        },
        {
          title: 'Botanical Color & Keratin',
          caption: 'Frizz-taming silk infusions & luminous multi-tone glossing',
          image:
            'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80',
          alt: 'Luxury hair treatment and salon finishing session',
        },
        {
          title: 'Private Lounge & Grooming',
          caption: 'Warm architectural interiors designed for unhurried pampering',
          image:
            'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80',
          alt: 'Upscale hair salon interior and grooming studio',
        },
      ],
      hours: [
        { day: 'Tuesday – Friday', time: '10:00 AM – 08:30 PM', status: 'Walk-in & Booking' },
        { day: 'Saturday – Sunday', time: '09:30 AM – 09:00 PM', status: 'Priority Slots' },
        { day: 'Monday', time: '11:00 AM – 07:00 PM (By Appointment)', status: 'Select Stylists' },
      ],
      quickSlots: ['10:30 AM', '12:30 PM', '03:30 PM', '06:00 PM', '07:30 PM'],
    },
    testimonials: [
      {
        quote: (name, city) =>
          `Finally a truly international-grade hair studio in ${city}. My balayage at ${name} grew out seamlessly for months and felt softer than ever.`,
        author: 'Shruti Menon',
        role: (city) => `Balayage & Keratin Client • ${city}`,
      },
      {
        quote: (name) =>
          `The Japanese head spa at ${name} is pure magic. Booking my Friday evening slot on WhatsApp took less than 20 seconds.`,
        author: 'Vikramaditya R.',
        role: (city) => `Head Spa & Grooming • ${city}`,
      },
      {
        quote: (name, city) =>
          `Zero pushy upselling, calm music, spotless tools, and a haircut that actually holds its shape at home. ${name} is unmatched in ${city}.`,
        author: 'Ananya Karthik',
        role: (city) => `Signature Cut & Facial • ${city}`,
      },
    ],
    booking: {
      modalTitle: 'WhatsApp Salon Appointment',
      modalSubtitle: (name, city) =>
        `Choose your ritual, stylist preference, and time slot to book directly with ${name} (${city}) on WhatsApp.`,
      slots: ['10:30 AM (Morning)', '12:30 PM (Midday)', '03:30 PM (Afternoon)', '06:00 PM (Evening)', '07:30 PM (Late Slot)'],
      stylists: ['Senior Creative Director', 'Color & Keratin Specialist', 'Skin & Head-Spa Therapist', 'First Available Stylist'],
      notesPlaceholder: 'Hair length, skin sensitivity, or preferred stylist...',
    },
  },

  bridal: {
    key: 'bridal',
    label: 'Bridal Collections',
    badge: 'Bridal Atelier & Silk Styling',
    theme: {
      pageBg: 'bg-[#FDF9F5] text-[#2B1E1A]',
      surfaceBg: 'bg-[#FAF1E8]',
      cardBg: 'bg-white/90',
      border: 'border-[#E9D7C8]',
      accentBg: 'bg-[#9E5E48]',
      accentHover: 'hover:bg-[#864D3A]',
      accentButton: 'bg-[#9E5E48] text-white hover:bg-[#864D3A]',
      accentText: 'text-[#9E5E48]',
      accentSoftBg: 'bg-[#F5E6DC]',
      accentSoftText: 'text-[#7D4532]',
      heroOverlay: 'from-[#2B1E1A]/80 via-[#2B1E1A]/35 to-transparent',
      badgeBg: 'bg-[#F5E6DC] text-[#7D4532] border-[#E4C9B8]',
      monogramBg: 'bg-gradient-to-br from-[#C88A72] to-[#8E4F3B] text-white',
      footerBg: 'bg-[#261A17] text-[#F7ECE3]',
      ctaRing: 'focus-visible:ring-[#9E5E48]',
      heroGlow: 'bg-[radial-gradient(circle_at_top_right,rgba(200,138,114,0.18),transparent_55%)]',
    },
    navLinks: [
      { label: 'Packages', href: '#services' },
      { label: 'Lookbook', href: '#showcase' },
      { label: 'Brides', href: '#reviews' },
    ],
    hero: {
      eyebrow: (city) => `Luxury Bridal & Silk Styling • ${city}`,
      headline: (name, city) => `${name} — Timeless Bridal Artistry in ${city}`,
      subheadline: (name, city) =>
        `Bespoke HD & airbrush bridal makeup, heirloom Kanjeevaram silk draping, and private trial sessions crafted for discerning brides across ${city}.`,
      primaryCta: 'Book Bridal Trial on WhatsApp',
      secondaryCta: 'View Lookbook Gallery',
      heroImage:
        'https://images.unsplash.com/photo-1783495696096-2a3062646455?auto=format&fit=crop&w=1200&q=80',
      heroImageAlt: 'South Asian bride in traditional red silk saree and gold jewelry',
      floatingStat: {
        value: '4.9 ★',
        label: (city) => `480+ Muhurtham Brides in ${city}`,
      },
      highlights: [
        'Private Pre-Wedding Trial',
        'Authentic Silk Saree Draping',
        'Sweat-Proof HD Finish',
      ],
    },
    servicesSection: {
      eyebrow: 'Curated Bridal Packages',
      title: (name, city) => `Signature Styling by ${name} in ${city}`,
      subtitle:
        'Tailored bridal and reception looks with dermatologist-tested luxury products, hair extensions, and traditional floral styling.',
      ctaLabel: 'Book Appointment / Enquire on WhatsApp',
      items: [
        {
          id: 'muhurtham-royal',
          tag: 'Most Requested',
          title: 'Royal Muhurtham Bridal Suite',
          price: '₹24,500 onwards',
          description: (city) =>
            `Complete morning wedding transformation in ${city} with luminous skin-finish makeup, custom eye artistry, and crisp Kanjeevaram box-pleat draping.`,
          features: [
            'HD / Airbrush Bridal Makeup & Hair',
            '2-Saree Pre-Pleating & Live Draping',
            'Fresh Mallipoo & Jadai Floral Setting',
          ],
        },
        {
          id: 'reception-glam',
          tag: 'Evening Couture',
          title: 'Reception & Sangeet Glam',
          price: '₹18,000 onwards',
          description: (city) =>
            `Soft-focus champagne glow, sculpted waves or sleek low-bun styling, and flawless studio-lit durability for ${city} evening receptions.`,
          features: [
            'Glass-Skin Luminous Base & Lashes',
            'Couture Gown or Lehenga Pinning',
            'Touch-Up Kit Included for Venue',
          ],
        },
        {
          id: 'silk-draping-trial',
          tag: 'Bespoke Trial',
          title: 'Silk Saree & Pre-Bridal Trial',
          price: '₹4,500 • Redeemable',
          description: (city) =>
            `Experience your wedding look before the big day at our ${city} studio — test foundation undertones, jewelry placement, and pallu pleats.`,
          features: [
            '1-on-1 Shade & Look Consultation',
            'Custom Pallu & Pleat Measurement',
            '100% Adjustable on Bridal Booking',
          ],
        },
      ],
    },
    showcaseSection: {
      type: 'gallery',
      eyebrow: 'Bridal Lookbook',
      title: (name) => `Signature Aesthetics by ${name}`,
      subtitle: (city) =>
        `Real bridal moods — from temple-gold Muhurtham classics to contemporary champagne reception looks curated in ${city}.`,
      ctaLabel: 'Enquire About This Look on WhatsApp',
      items: [
        {
          title: 'Kanjeevaram Heritage',
          caption: 'Matte gold eye, temple jewelry setting & crisp silk pleats',
          image:
            'https://images.unsplash.com/photo-1751968064162-5dc57d8de0cc?auto=format&fit=crop&w=900&q=80',
          alt: 'Traditional bridal jewelry, maang tikka and ethnic silk styling',
        },
        {
          title: 'Rose-Gold Dewy Finish',
          caption: 'Soft-lit skin prep & hand-crafted floral hair artistry',
          image:
            'https://images.unsplash.com/photo-1769500802040-528612c67eed?auto=format&fit=crop&w=900&q=80',
          alt: 'South Asian bridal makeup portrait with refined jewelry',
        },
        {
          title: 'Mehendi & Haldi Glow',
          caption: 'Lightweight breathable radiance built for daytime celebrations',
          image:
            'https://images.unsplash.com/photo-1751968064042-c258b664bc92?auto=format&fit=crop&w=900&q=80',
          alt: 'Bridal portrait showcasing fine makeup and festive ornaments',
        },
      ],
    },
    testimonials: [
      {
        quote: (name, city) =>
          `Booking my Muhurtham look with ${name} was the best wedding decision I made in ${city}. My silk saree stayed crisp for 10 hours straight without a single crease.`,
        author: 'Divya Bharathi',
        role: (city) => `Muhurtham Bride • ${city}`,
      },
      {
        quote: (name) =>
          `The pre-bridal trial gave me total peace of mind. ${name} matched my undertone so naturally that everyone asked how my skin looked so radiant on camera.`,
        author: 'Keerthana R.',
        role: (city) => `Reception & Sangeet • ${city}`,
      },
      {
        quote: (name, city) =>
          `Punctual at 4:30 AM, calm under pressure, and super hygienic brushes. Every bride in ${city} deserves the ${name} experience.`,
        author: 'Sneha Sundaram',
        role: (city) => `Bridal Party Styling • ${city}`,
      },
    ],
    booking: {
      modalTitle: 'WhatsApp Bridal Trial & Booking',
      modalSubtitle: (name, city) =>
        `Preview how brides in ${city} reserve dates and trials directly with ${name} on WhatsApp once your site is live.`,
      slots: ['10:30 AM (Studio Trial)', '02:00 PM (Consultation)', '05:30 PM (Evening Slot)', 'Muhurtham Date Inquiry'],
      notesPlaceholder: 'Wedding date, venue in city, or saree count...',
    },
  },

  dental: {
    key: 'dental',
    label: 'Dental & Clinic',
    badge: 'Modern Dental & Implant Studio',
    theme: {
      pageBg: 'bg-[#F7FBFA] text-[#0F292E]',
      surfaceBg: 'bg-[#ECF6F4]',
      cardBg: 'bg-white',
      border: 'border-[#D2E7E3]',
      accentBg: 'bg-[#0F766E]',
      accentHover: 'hover:bg-[#0B5D57]',
      accentButton: 'bg-[#0F766E] text-white hover:bg-[#0B5D57]',
      accentText: 'text-[#0F766E]',
      accentSoftBg: 'bg-[#E2F3F0]',
      accentSoftText: 'text-[#0B5D57]',
      heroOverlay: 'from-[#0B252A]/80 via-[#0B252A]/35 to-transparent',
      badgeBg: 'bg-[#E2F3F0] text-[#0B5D57] border-[#BBE0D9]',
      monogramBg: 'bg-gradient-to-br from-[#14B8A6] to-[#0F766E] text-white',
      footerBg: 'bg-[#0B2328] text-[#E9F5F3]',
      ctaRing: 'focus-visible:ring-[#0F766E]',
      heroGlow: 'bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.14),transparent_55%)]',
    },
    navLinks: [
      { label: 'Treatments', href: '#services' },
      { label: 'Clinic Hours', href: '#showcase' },
      { label: 'Patients', href: '#reviews' },
    ],
    hero: {
      eyebrow: (city) => `Precision Dental & Implant Care • ${city}`,
      headline: (name, city) => `${name} — Gentle, Digital Dentistry in ${city}`,
      subheadline: (name, city) =>
        `Painless root canals, German-grade dental implants, clear aligners, and family preventive care delivered with 7-step sterilization in ${city}.`,
      primaryCta: 'Book Dental Slot on WhatsApp',
      secondaryCta: 'View Clinic Hours',
      heroImage:
        'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
      heroImageAlt: 'Clean modern dental clinic interior and treatment suite',
      floatingStat: {
        value: '100%',
        label: (city) => `Digital X-Ray & Sterile Care in ${city}`,
      },
      highlights: [
        'Same-Day Pain Relief Slots',
        '3D Digital Smile Scans',
        'Class-B Autoclave Hygiene',
      ],
    },
    servicesSection: {
      eyebrow: 'Specialized Treatments',
      title: (name, city) => `Clinical Excellence at ${name}, ${city}`,
      subtitle:
        'Transparent treatment plans with digital intra-oral camera walkthroughs so every patient knows their options before care begins.',
      ctaLabel: 'Book Appointment / Enquire on WhatsApp',
      items: [
        {
          id: 'implants-crowns',
          tag: 'Permanent Care',
          title: 'Dental Implants & Zirconia Crowns',
          price: 'Digital 3D Planning',
          description: (city) =>
            `Single-tooth and full-arch titanium implants placed with computer-guided precision at our ${city} clinic for natural bite strength.`,
          features: [
            'CBCT-Guided Painless Placement',
            'Custom Shade-Matched Zirconia',
            '10+ Year Clinical Warranty Support',
          ],
        },
        {
          id: 'painless-rct',
          tag: 'Single Sitting',
          title: 'Microscopic Root Canal & Restorations',
          price: 'Same-Day Relief',
          description: (city) =>
            `Rotary endodontics with apex locators and gentle local anesthesia so ${city} patients experience zero discomfort during tooth rescue.`,
          features: [
            'Digital RVG Instant X-Ray',
            'Single-Visit Rotary Cleaning',
            'Tooth-Colored Composite Sealing',
          ],
        },
        {
          id: 'aligners-whitening',
          tag: 'Smile Design',
          title: 'Clear Aligners & Laser Whitening',
          price: 'Custom Smile Preview',
          description: (city) =>
            `Invisible orthodontic aligners and enamel-safe laser whitening designed for professionals and smiles across ${city}.`,
          features: [
            'Digital 3D Smile Simulation',
            'Removable BPA-Free Trays',
            '35-Minute Sensitivity-Free Glow',
          ],
        },
      ],
    },
    showcaseSection: {
      type: 'hours',
      eyebrow: 'Clinic Schedule & Suite',
      title: (name, city) => `Visit ${name} in ${city}`,
      subtitle: (city) =>
        `Walk-in emergency care and pre-booked WhatsApp slots available daily in ${city} with zero long waiting room queues.`,
      ctaLabel: 'Reserve This Slot on WhatsApp',
      image:
        'https://images.unsplash.com/photo-1663755489920-5e09f66d011a?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Dentist conducting gentle patient consultation in sterile clinic',
      secondaryImage:
        'https://images.unsplash.com/photo-1551601651-09492b5468b6?auto=format&fit=crop&w=900&q=80',
      secondaryImageAlt: 'Modern dental examination chair and hygiene equipment',
      hours: [
        { day: 'Monday – Friday', time: '09:30 AM – 01:30 PM  •  04:30 PM – 08:30 PM', status: 'Open Daily' },
        { day: 'Saturday', time: '09:30 AM – 02:00 PM  •  04:30 PM – 07:30 PM', status: 'Weekend Slots' },
        { day: 'Sunday', time: '10:00 AM – 01:00 PM (By Prior Appointment)', status: 'Emergency Care' },
      ],
      quickSlots: ['10:00 AM', '12:00 PM', '05:00 PM', '07:00 PM'],
    },
    testimonials: [
      {
        quote: (name, city) =>
          `I was terrified of root canals, but the doctors at ${name} in ${city} finished mine in one painless sitting while explaining every X-ray on screen.`,
        author: 'Aravind Krishnan',
        role: (city) => `Root Canal & Crown • ${city}`,
      },
      {
        quote: (name) =>
          `Spotless clinic, zero waiting time after WhatsApp booking, and super gentle with my 7-year-old daughter. Truly trustworthy care at ${name}.`,
        author: 'Meenakshi V.',
        role: (city) => `Family Dental Care • ${city}`,
      },
      {
        quote: (name, city) =>
          `Got my dental implant and laser whitening done at ${name}. Easily the cleanest, most transparent clinic in ${city}.`,
        author: 'Prakash Natarajan',
        role: (city) => `Implant Patient • ${city}`,
      },
    ],
    booking: {
      modalTitle: 'WhatsApp Dental Slot Booking',
      modalSubtitle: (name, city) =>
        `Preview how patients in ${city} pick a treatment and confirm an appointment slot with ${name} directly on WhatsApp.`,
      slots: ['10:00 AM (Morning)', '12:00 PM (Midday)', '05:00 PM (Evening)', '07:00 PM (After Work)'],
      notesPlaceholder: 'Toothache, routine cleaning, or aligner query...',
    },
  },

  interiors: {
    key: 'interiors',
    label: 'Interiors & Studio',
    badge: 'Architecture & Modular Interiors',
    theme: {
      pageBg: 'bg-[#F6F1EA] text-[#1E1B18]',
      surfaceBg: 'bg-[#ECE4D8]',
      cardBg: 'bg-[#FCF9F4]',
      border: 'border-[#DDD2C2]',
      accentBg: 'bg-[#26221E]',
      accentHover: 'hover:bg-[#3A342E]',
      accentButton: 'bg-[#26221E] text-white hover:bg-[#3A342E]',
      accentText: 'text-[#8C6239]',
      accentSoftBg: 'bg-[#EAE0D2]',
      accentSoftText: 'text-[#6B4A28]',
      heroOverlay: 'from-[#181512]/85 via-[#181512]/40 to-transparent',
      badgeBg: 'bg-[#EAE0D2] text-[#6B4A28] border-[#D7C6B0]',
      monogramBg: 'bg-gradient-to-br from-[#3D352E] to-[#1A1714] text-[#E6C79C]',
      footerBg: 'bg-[#191714] text-[#EFE8DF]',
      ctaRing: 'focus-visible:ring-[#8C6239]',
      heroGlow: 'bg-[radial-gradient(circle_at_top_right,rgba(185,139,86,0.16),transparent_55%)]',
    },
    navLinks: [
      { label: 'Services', href: '#services' },
      { label: 'Portfolio', href: '#showcase' },
      { label: 'Clients', href: '#reviews' },
    ],
    hero: {
      eyebrow: (city) => `Bespoke Interiors & Modular Kitchens • ${city}`,
      headline: (name, city) => `${name} — Crafted Living Spaces in ${city}`,
      subheadline: (name, city) =>
        `Factory-finished modular kitchens, floor-to-ceiling wardrobes, and turnkey villa interiors engineered for timeless warmth across ${city}.`,
      primaryCta: 'Request Free Quote on WhatsApp',
      secondaryCta: 'Explore Portfolio',
      heroImage:
        'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=80',
      heroImageAlt: 'Contemporary modular kitchen interior with warm architectural lighting',
      floatingStat: {
        value: '45 Days',
        label: (city) => `Turnkey Handover Track Record in ${city}`,
      },
      highlights: [
        'Free 3D Design Walkthrough',
        '10-Year Plywood & Hardware Warranty',
        'Transparent Sq.Ft Pricing',
      ],
    },
    servicesSection: {
      eyebrow: 'Design & Execution',
      title: (name, city) => `Turnkey Solutions by ${name} in ${city}`,
      subtitle:
        'From concept moodboards and 3D renders to precision CNC factory finish and on-site installation — managed end-to-end.',
      ctaLabel: 'Book Free Consultation / Quote on WhatsApp',
      items: [
        {
          id: 'modular-kitchen',
          tag: 'BWP Marine Ply',
          title: 'Luxury Modular Kitchens',
          price: 'Custom Sq.Ft Quote',
          description: (city) =>
            `Ergonomic L-shaped, island, and parallel kitchens in ${city} built with anti-scratch acrylic, fluted glass, and German soft-close hardware.`,
          features: [
            'Moisture-Resistant BWP Marine Grade',
            'Hettich / Blum Soft-Close Channels',
            'Quartz Countertop & Chimney Integration',
          ],
        },
        {
          id: 'full-home-turnkey',
          tag: '2BHK / 3BHK / Villa',
          title: 'Full-Home Turnkey Interiors',
          price: '45-Day Delivery',
          description: (city) =>
            `Cohesive living, dining, false ceiling, and wardrobe architecture tailored to ${city} apartments and independent villas.`,
          features: [
            'Photorealistic 3D Renders Before Work',
            'Wardrobes, TV Units & Cove Lighting',
            'Dedicated Site Engineer Updates',
          ],
        },
        {
          id: 'commercial-studio',
          tag: 'Workspace & Retail',
          title: 'Boutique & Office Studios',
          price: 'Free Site Visit',
          description: (city) =>
            `High-impact reception lounges, acoustic cabins, and warm timber-stone palettes for ${city} clinics, showrooms, and offices.`,
          features: [
            'Space-Maximizing Layout Planning',
            'Warm Architectural Lighting Plan',
            'Fixed Milestone Budget Guarantee',
          ],
        },
      ],
    },
    showcaseSection: {
      type: 'portfolio',
      eyebrow: 'Selected Works',
      title: (name, city) => `Portfolio Highlights from ${name}, ${city}`,
      subtitle: (city) =>
        `Warm charcoal, natural oak, and brushed brass spaces designed and delivered for homeowners across ${city}.`,
      ctaLabel: 'Get Similar Space Estimate on WhatsApp',
      items: [
        {
          title: 'Island Kitchen & Breakfast Bar',
          meta: '320 sq.ft • Matte Charcoal & Quartz',
          image:
            'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80',
          alt: 'Modern open kitchen with island counter and sleek cabinetry',
        },
        {
          title: 'Sandstone Living & Lounge',
          meta: 'Turnkey 3BHK • Warm Timber & Linen',
          image:
            'https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?auto=format&fit=crop&w=900&q=80',
          alt: 'Warm contemporary living room interior with architectural lighting',
        },
        {
          title: 'Open-Plan Dining & Sofa Suite',
          meta: 'Villa Remodel • Natural Daylight Flow',
          image:
            'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=900&q=80',
          alt: 'Open-concept living room with sofa and adjacent modern kitchen',
        },
      ],
    },
    testimonials: [
      {
        quote: (name, city) =>
          `${name} transformed our bare 3BHK in ${city} into a calm, magazine-worthy home in 42 days flat — with zero hidden costs beyond the initial BOQ.`,
        author: 'Karthik & Priya S.',
        role: (city) => `3BHK Turnkey Interiors • ${city}`,
      },
      {
        quote: (name) =>
          `The modular kitchen finish and soft-close pantry storage from ${name} feel rock solid. Their 3D preview matched the final handover 100%.`,
        author: 'Raghavan Iyer',
        role: (city) => `Villa Modular Kitchen • ${city}`,
      },
      {
        quote: (name, city) =>
          `From site measurement to final deep cleaning, ${name} handled every detail professionally. Best interior studio experience in ${city}.`,
        author: 'Nandini Moorthy',
        role: (city) => `Boutique Studio Fit-out • ${city}`,
      },
    ],
    booking: {
      modalTitle: 'WhatsApp Consultation & Quote Request',
      modalSubtitle: (name, city) =>
        `Preview how homeowners in ${city} request a free site visit and 3D estimate directly from ${name} on WhatsApp.`,
      slots: ['Site Measurement Visit', 'Studio 3D Design Review', 'Modular Kitchen Quote', 'Full-Home BOQ Call'],
      notesPlaceholder: 'Property type (2BHK/3BHK/Villa), possession date, or area...',
    },
  },
};

export function resolveNichePreset(nicheParam) {
  const normalized = (nicheParam || '').trim().toLowerCase();
  if (normalized === 'salon' || normalized === 'saloon' || normalized === 'spa') {
    return NICHE_PRESETS.salon;
  }
  if (normalized === 'dental' || normalized === 'clinic') {
    return NICHE_PRESETS.dental;
  }
  if (normalized === 'interiors' || normalized === 'studio') {
    return NICHE_PRESETS.interiors;
  }
  return NICHE_PRESETS.bridal;
}

export function getMonogram(name) {
  const words = (name || 'L')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'LT';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}
