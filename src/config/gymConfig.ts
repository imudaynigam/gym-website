export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
  image: string;
  socials: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface Program {
  id: string;
  title: string;
  description: string;
  image: string;
  benefits: string[];
}

export interface Facility {
  id: string;
  title: string;
  description: string;
  image: string;
  size: 'small' | 'large' | 'medium';
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  popular: boolean;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  image: string;
  videoUrl?: string; // Optional mockup for video testimonial
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Transformation {
  id: string;
  name: string;
  beforeImage: string;
  afterImage: string;
  resultText: string;
  testimonial: string;
}

export interface GymConfig {
  branding: {
    name: string;
    logoText: string;
    logoHighlight: string;
    phone: string;
    email: string;
    address: string;
    whatsappNumber: string; // international format without + or spaces, e.g. 1234567890
    whatsappWelcomeMessage: string;
    googleMapsEmbedUrl: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    schema: {
      priceRange: string;
      openingHours: string[];
      latitude: number;
      longitude: number;
    };
  };
  hero: {
    headline: string;
    headlineHighlight: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustIndicators: {
      membersCount: string;
      rating: string;
      features: string[];
    };
    bgImage: string;
    bgVideo?: string;
  };
  whyChooseUs: {
    title: string;
    subtitle: string;
    items: {
      id: string;
      title: string;
      description: string;
      icon: string; // Lucide icon name
    }[];
  };
  about: {
    title: string;
    subtitle: string;
    founderName: string;
    founderRole: string;
    founderImage: string;
    storyParagraphs: string[];
    stats: {
      value: number;
      suffix: string;
      label: string;
    }[];
  };
  programs: {
    title: string;
    subtitle: string;
    list: Program[];
  };
  transformations: {
    title: string;
    subtitle: string;
    list: Transformation[];
  };
  facilities: {
    title: string;
    subtitle: string;
    list: Facility[];
  };
  trainers: {
    title: string;
    subtitle: string;
    list: Trainer[];
  };
  pricing: {
    title: string;
    subtitle: string;
    plans: PricingPlan[];
    featuresComparison: {
      feature: string;
      basic: boolean | string;
      pro: boolean | string;
      elite: boolean | string;
    }[];
  };
  testimonials: {
    title: string;
    subtitle: string;
    googleRating: string;
    totalReviews: string;
    list: Testimonial[];
  };
  faqs: {
    title: string;
    subtitle: string;
    list: FAQ[];
  };
  leadPopup: {
    delaySeconds: number;
    title: string;
    subtitle: string;
    offerText: string;
    couponCode: string;
  };
}

export const gymConfig: GymConfig = {
  branding: {
    name: "ORIGIN fitness",
    logoText: "ORIGIN",
    logoHighlight: "FITNESS",
    phone: "+91 98765 43210",
    email: "info@originfitness.in",
    address: "J1/104, KDMA road, near President Hotel, Awas Vikas, Kalyanpur, Kanpur, Uttar Pradesh 208019",
    whatsappNumber: "919876543210",
    whatsappWelcomeMessage: "Hi ORIGIN fitness! I'm interested in booking a free trial session.",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3570.6272370775836!2d80.2762658!3d26.4838502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c3737a59e47fb%3A0xa6fdee9b1ee219b4!2sORIGIN+fitness!5e0!3m2!1sen!2sin!4v1780865213000!5m2!1sen!2sin"
  },
  seo: {
    title: "ORIGIN fitness | Premium Gym & Strength Center in Kalyanpur, Kanpur",
    description: "Experience state-of-the-art strength training, expert fitness coaching, and a premium community at Kalyanpur's top fitness center - ORIGIN fitness. Book a free session today!",
    keywords: ["gym in kalyanpur", "gym in kanpur", "origin fitness kanpur", "best gym in kanpur", "personal training kanpur", "strength training kalyanpur", "crossfit kanpur"],
    schema: {
      priceRange: "₹₹",
      openingHours: [
        "Mo-Sa 05:00-22:00",
        "Su 08:00-22:00"
      ],
      latitude: 26.4838502,
      longitude: 80.2762658
    }
  },
  hero: {
    headline: "TRANSFORM YOUR BODY.",
    headlineHighlight: "ELEVATE YOUR LIFE.",
    subheadline: "Premium fitness coaching, expert trainers, world-class equipment, and a relentless community built to unlock your absolute best self.",
    ctaPrimary: "Book Free Trial",
    ctaSecondary: "View Memberships",
    trustIndicators: {
      membersCount: "5,200+",
      rating: "4.9★",
      features: [
        "Certified Elite Trainers",
        "Imported Heavy Equipment",
        "Premium Recovery Lounge"
      ]
    },
    // High-quality dark fitness background images
    bgImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1920&auto=format&fit=crop"
  },
  whyChooseUs: {
    title: "WHY CHOOSE US",
    subtitle: "What makes ORIGIN fitness the ultimate destination for your physical evolution.",
    items: [
      {
        id: "coaches",
        title: "Expert Coaches",
        description: "Work with elite trainers certified in exercise science, nutrition, and athletic performance tailoring to your needs.",
        icon: "ShieldAlert" // Map to Lucide icon dynamically
      },
      {
        id: "equipment",
        title: "Modern Equipment",
        description: "Train with top-tier gear from Hammer Strength, Eleiko, and Life Fitness in clean, spacious facilities.",
        icon: "TrendingUp"
      },
      {
        id: "plans",
        title: "Personalized Plans",
        description: "Receive customized training programs and nutritional guides structured around your metabolic rate and goals.",
        icon: "Settings"
      },
      {
        id: "results",
        title: "Results Driven",
        description: "Track your body composition and physical metrics with our InBody scanner and performance tracking app.",
        icon: "Award"
      }
    ]
  },
  about: {
    title: "ABOUT ORIGIN",
    subtitle: "Built on sweat, community, and scientific training methods since 2018.",
    founderName: "Vikram Malhotra",
    founderRole: "Founder & Head Strength Coach",
    founderImage: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=600&auto=format&fit=crop",
    storyParagraphs: [
      "Founded with the vision to bridge the gap between scientific athletic preparation and mainstream fitness, ORIGIN fitness has grown from a private garage gym to the state's leading functional training facility.",
      "We believe that everyone deserves high-performance coaching and a premium training environment. We do not just sell gym access; we deliver structure, discipline, and guaranteed life-altering results."
    ],
    stats: [
      { value: 5000, suffix: "+", label: "Active Members" },
      { value: 25, suffix: "+", label: "Elite Coaches" },
      { value: 15, suffix: "k", label: "Sq. Ft Facility" },
      { value: 99, suffix: "%", label: "Success Rate" }
    ]
  },
  programs: {
    title: "OUR PROGRAMS",
    subtitle: "Choose the perfect discipline designed to challenge your limits and get results.",
    list: [
      {
        id: "strength-training",
        title: "Strength Training",
        description: "Master barbell mechanics, build dense muscle fibers, and hit personal records under expert supervision.",
        image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop",
        benefits: ["Powerlifting Technique", "Hypertrophy Programming", "Injury Prevention"]
      },
      {
        id: "bodybuilding",
        title: "Bodybuilding & Sculpting",
        description: "High-volume aesthetic hypertrophy focusing on body symmetry, muscle isolation, and fat reduction.",
        image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop",
        benefits: ["Hypertrophy Focus", "Isolation Mechanics", "Symmetry Coaching"]
      },
      {
        id: "crossfit-training",
        title: "CrossFit & Conditioning",
        description: "High-intensity functional movements combining gymnastics, Olympic weightlifting, and metabolic conditioning.",
        image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop",
        benefits: ["Cardiovascular Capacity", "Olympic Lifting", "Gymnastics Basics"]
      },

      {
        id: "functional-fitness",
        title: "Functional Training",
        description: "Movements engineered to improve real-world physical output: posture, core stability, balance, and power.",
        image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800&auto=format&fit=crop",
        benefits: ["Core Stability", "Multi-planar Movement", "Athletic Mobility"]
      },
      {
        id: "personal-coaching",
        title: "1-on-1 Personal Training",
        description: "Ultimate accountability and completely custom workout plans based on personal biological baselines.",
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop",
        benefits: ["Custom Bio-programming", "Nutritional Tracking", "Flexible Schedule"]
      },
      {
        id: "nutrition-coaching",
        title: "Nutrition & Lifestyle",
        description: "Bio-individual macro targets, meal prep blueprints, and behavior coaching to fuel performance and body composition.",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop",
        benefits: ["Macro Counting Guides", "Hormonal Health Support", "Habit Stacking Blueprints"]
      }
    ]
  },
  transformations: {
    title: "PROVEN TRANSFORMATIONS",
    subtitle: "Real results from real members who dedicated themselves to the ORIGIN methodology.",
    list: [
      {
        id: "trans-1",
        name: "Dev K.",
        beforeImage: "/transformations/david_before.png",
        afterImage: "/transformations/david_after.png",
        resultText: "Lost 42 lbs & Gained 12 lbs Muscle in 6 Months",
        testimonial: "Training at ORIGIN fitness completely rewired my habits. The personalized meal plan and heavy lifting routines made the fat drop off fast while keeping my strength rising."
      },
      {
        id: "trans-2",
        name: "Shreya L.",
        beforeImage: "/transformations/sarah_before.png",
        afterImage: "/transformations/sarah_after.png",
        resultText: "Rehabbed Back Injury & Added 80 lbs to Deadlift",
        testimonial: "After a disc bulge, I was terrified of squats. Coach Vikram rebuilt my core stability step-by-step. I am now completely pain-free and stronger than ever."
      }
    ]
  },
  facilities: {
    title: "WORLD-CLASS FACILITIES",
    subtitle: "A luxury environment designed to support maximum intensity and recovery.",
    list: [
      {
        id: "strength-zone",
        title: "Strength Zone",
        description: "Platforms, competition plates, and custom steel cages for heavy compounds.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
        size: "large"
      },
      {
        id: "cardio-hub",
        title: "Cardio Zone",
        description: "Assault bikes, curved treadmills, and rowing machines with telemetry tracking.",
        image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop",
        size: "medium"
      },
      {
        id: "recovery-lounge",
        title: "Infrared Sauna & Recovery",
        description: "Steam rooms, contrast cold plunges, and compression leg wraps.",
        image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800&auto=format&fit=crop",
        size: "medium"
      },
      {
        id: "cafe",
        title: "ORIGIN Fuel Bar & Cafe",
        description: "Organic pre-workout coffees, high-protein shakes, and performance meal preps.",
        image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?q=80&w=800&auto=format&fit=crop",
        size: "small"
      },
      {
        id: "lockers",
        title: "Luxury Locker Rooms",
        description: "Keyless lockers, premium body products, high-power hair dryers, and towel service.",
        image: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=800&auto=format&fit=crop",
        size: "medium"
      }
    ]
  },
  trainers: {
    title: "MEET THE ORIGIN COACHES",
    subtitle: "Industry leaders committed to providing Elite-level coaching and accountability.",
    list: [
      {
        id: "t1",
        name: "Vikram Malhotra",
        role: "Founder & Head Strength Coach",
        specialization: "Olympic Weightlifting & Powerlifting",
        experience: "12+ Years Coaching",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop", // High quality portrait
        socials: {
          instagram: "https://instagram.com",
          twitter: "https://twitter.com"
        }
      },
      {
        id: "t2",
        name: "Ananya Sharma",
        role: "Senior Coach & Dietitian",
        specialization: "Hypertrophy & Metabolic Restoration",
        experience: "8+ Years Coaching",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
        socials: {
          instagram: "https://instagram.com",
          linkedin: "https://linkedin.com"
        }
      },
      {
        id: "t3",
        name: "Kabir Sen",
        role: "Head CrossFit Coach",
        specialization: "Gymnastics & Athletic Conditioning",
        experience: "6+ Years Coaching",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
        socials: {
          instagram: "https://instagram.com",
          twitter: "https://twitter.com"
        }
      }
    ]
  },
  pricing: {
    title: "MEMBERSHIP PLANS",
    subtitle: "Invest in your body. Simple, transparent pricing options tailored to your commitment.",
    plans: [
      {
        id: "basic",
        name: "Basic Access",
        price: "1,999",
        period: "mo",
        description: "Ideal for self-directed lifters seeking premium gym equipment.",
        popular: false,
        features: [
          "Full Access to Strength & Cardio areas",
          "Clean locker rooms & towel service",
          "Free Wi-Fi & device charging stations",
          "1 InBody composition analysis per quarter"
        ]
      },
      {
        id: "pro",
        name: "Origin Elite Pro",
        price: "3,499",
        period: "mo",
        description: "Perfect for functional training, class lovers, and progress trackers.",
        popular: true,
        features: [
          "Everything in Basic Access",
          "Unlimited Group Classes (CrossFit, HIIT, Yoga)",
          "Access to Recovery Lounge (Sauna & Cold Plunge)",
          "Monthly InBody analysis & goals review",
          "10% discount at the ORIGIN Fuel Bar"
        ]
      },
      {
        id: "elite",
        name: "Championship Coach",
        price: "7,999",
        period: "mo",
        description: "Ultimate setup: custom biology-based programming & 1-on-1 coaching.",
        popular: false,
        features: [
          "Everything in Pro Access",
          "4 private 1-on-1 coaching sessions per month",
          "Fully personalized training app profile & plans",
          "Custom weekly macro/meal planning alignment",
          "Unlimited recovery lounge & sauna access",
          "Priority booking & free guest pass each month"
        ]
      }
    ],
    featuresComparison: [
      { feature: "Daily Gym Access", basic: true, pro: true, elite: true },
      { feature: "Locker Rooms & Shower Service", basic: true, pro: true, elite: true },
      { feature: "Group & CrossFit Classes", basic: "No", pro: "Unlimited", elite: "Unlimited" },
      { feature: "Infrared Sauna & Recovery Area", basic: "Guest Pass", pro: "Unlimited", elite: "Unlimited" },
      { feature: "Monthly Body Metrics (InBody)", basic: "Quarterly", pro: "Monthly", elite: "Bi-Weekly" },
      { feature: "Private 1-on-1 Coaching Sessions", basic: "No", pro: "No", elite: "4 Sessions / Mo" },
      { feature: "Custom Nutrition Design", basic: "No", pro: "Generic Guide", elite: "Custom Plan & Weekly Edit" },
      { feature: "Fuel Bar Discount", basic: "No", pro: "10%", elite: "20%" }
    ]
  },
  testimonials: {
    title: "COMMUNITY FEEDBACK",
    subtitle: "Don't just take our word for it—read real experiences from verified members.",
    googleRating: "4.9",
    totalReviews: "482 Reviews",
    list: [
      {
        id: "test-1",
        name: "Rohan Mehta",
        role: "Member since 2021",
        rating: 5,
        text: "ORIGIN fitness is hands down the best gym in Kalyanpur. The space is huge, machines are imported and top-notch, and the environment is very motivating. Vikram sir and the other trainers guide you step-by-step on squats and deadlifts.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
      },
      {
        id: "test-2",
        name: "Aditi Rao",
        role: "Member since 2023",
        rating: 5,
        text: "Extremely professional unisex gym in Kanpur. I joined for weight management and body transformation. The staff is polite, trainers are highly knowledgeable, and they maintain great hygiene. Best choice for female fitness enthusiasts!",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
      },
      {
        id: "test-3",
        name: "Karan Malhotra",
        role: "Member since 2022",
        rating: 5,
        text: "Perfect workout atmosphere with all the heavy training equipment you need. From calisthenics pull-up setups to solid cardio hubs, ORIGIN has everything. The pricing is very reasonable for the quality they offer.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
      }
    ]
  },
  faqs: {
    title: "FREQUENTLY ASKED QUESTIONS",
    subtitle: "Everything you need to know about joining and training at ORIGIN fitness.",
    list: [
      {
        id: "faq-1",
        question: "Can I try ORIGIN fitness before buying a membership?",
        answer: "Absolutely! We offer a completely free trial session for local residents. You can click 'Book Free Trial' anywhere on this page, fill out the quick capture form, and our team will text/email your trial code."
      },
      {
        id: "faq-2",
        question: "What is your cancellation policy?",
        answer: "We believe in transparency. Basic and Pro memberships run month-to-month and can be canceled or paused by providing a 14-day notice before your billing cycle starts. No hidden termination fees."
      },
      {
        id: "faq-3",
        question: "Do you have parking facilities?",
        answer: "Yes. We have a dedicated, lit, secure parking area directly in front of the building with over 150 stalls, free of charge to all active members."
      },
      {
        id: "faq-4",
        question: "Is there a guest policy?",
        answer: "Elite members get 1 free guest pass per month. Otherwise, members can purchase guest day passes at the reception desk for $20 per visit."
      },
      {
        id: "faq-5",
        question: "Are lockers and towels included?",
        answer: "Yes, premium full-sized towels, showers, organic body wash/shampoo, keyless security lockers, and blow dryers are fully complimentary for all active members."
      }
    ]
  },
  leadPopup: {
    delaySeconds: 10,
    title: "Unlock Your Potential",
    subtitle: "CLAIM YOUR FREE FIRST CLASS PASS",
    offerText: "Sign up in the next 2 minutes to lock in a complimentary 1-on-1 assessment and group fitness pass.",
    couponCode: "ORIGINFIRSTFREE"
  }
};
