import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import LeverSwitch from './LeverSwitch';
import CharacterAvatar from './CharacterAvatar';
import { ArrowLeft, ArrowUpRight, X, ChevronLeft, ChevronRight, Maximize2, ZoomIn } from 'lucide-react';

export default function HMCaseStudy({ onBack, onNavigateSection, isLight = false, onToggleTheme }) {
  // Scroll to top state
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Lightbox Modal State for Process Images
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Pinned Horizontal Scroll Gallery Refs & State
  const pinnedGalleryRef = useRef(null);
  const screensTrackRef = useRef(null);
  const [galleryScrollRange, setGalleryScrollRange] = useState(0);
  const [activeScreenIndex, setActiveScreenIndex] = useState(1);

  const { scrollYProgress: galleryProgress } = useScroll({
    target: pinnedGalleryRef,
    offset: ['start start', 'end end']
  });

  useEffect(() => {
    const calcRange = () => {
      if (screensTrackRef.current) {
        const trackW = screensTrackRef.current.scrollWidth;
        const windowW = window.innerWidth;
        const paddingEnd = Math.min(windowW * 0.12, 160);
        setGalleryScrollRange(Math.max(0, trackW - windowW + paddingEnd));
      }
    };
    calcRange();
    const timer = setTimeout(calcRange, 300);
    window.addEventListener('resize', calcRange);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', calcRange);
    };
  }, []);

  useMotionValueEvent(galleryProgress, 'change', (latest) => {
    const screenIdx = Math.min(9, Math.max(1, Math.floor(latest * 9) + 1));
    setActiveScreenIndex(screenIdx);
  });

  const screensX = useTransform(galleryProgress, [0, 1], [0, -galleryScrollRange]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev > 0 ? prev - 1 : processVisuals.length - 1));
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev < processVisuals.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [lightboxIndex]);

  // Process Visuals with Full Hi-Res Lightbox Support
  const processVisuals = [
    {
      img: 'userflow.jpg',
      label: '1. User Flow & Decision Architecture',
      desc: 'Complete decision flow mapping user navigation from cart to payment gateway, eliminating loops and dead-ends.'
    },
    {
      img: 'lofi.jpg',
      label: '2. Low-Fidelity Paper & Wireframes',
      desc: 'Early paper mockups and structural wireframes testing 3-step vs 4-step checkout layout on mobile viewports.'
    },
    {
      img: 'proto.jpg',
      label: '3. Interactive Figma Prototyping',
      desc: 'Connected Figma high-fidelity prototype testing inline validation states, guest flow, and payment method chips.'
    },
    {
      img: 'visual.jpg',
      label: '4. Visual Design & Slussen-Mono',
      desc: 'Visual system and typographic hierarchy built on Slussen-Mono, maintaining high contrast and accessibility.'
    },
    {
      img: 'components.jpg',
      label: '5. Design System & Components',
      desc: 'Comprehensive UI component set: floating form inputs, error indicators, promo badges, and order summary cards.'
    },
    {
      img: 'journey.jpg',
      label: '6. Full Journey Mapping',
      desc: 'Comprehensive 6-stage end-to-end customer journey map detailing touchpoints, emotions, pain points, and opportunities.'
    }
  ];

  // Simulator State (Aanya's Checkout)
  const [simMode, setSimMode] = useState('old'); // 'old' or 'new'
  const [simStep, setSimStep] = useState(0);

  // Flip cards state (indices 0, 1, 2, 3)
  const [flippedCards, setFlippedCards] = useState([false, false, false, false]);
  const toggleFlip = (index) => {
    setFlippedCards((prev) => {
      const copy = [...prev];
      copy[index] = !copy[index];
      return copy;
    });
  };

  // Journey Map State
  const [activeStage, setActiveStage] = useState(2); // default to 'Purchase'

  // Empathy Tabs State
  const [activeEmpathyTab, setActiveEmpathyTab] = useState('Says');

  // Promises Tabs State
  const [activePromise, setActivePromise] = useState(0);

  // Video Reel State
  const videoRef = useRef(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(true);

  const toggleVideoPlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => setIsVideoPlaying(true)).catch(() => {});
    } else {
      videoRef.current.pause();
      setIsVideoPlaying(false);
    }
  };

  const toggleVideoSound = () => {
    if (!videoRef.current) return;
    const newMuted = !videoRef.current.muted;
    videoRef.current.muted = newMuted;
    setIsVideoMuted(newMuted);
    if (!newMuted) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
      setIsVideoPlaying(true);
    }
  };

  // Carousel scroll
  const carouselRef = useRef(null);
  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 340;
      carouselRef.current.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
    }
  };

  // Simulator Data
  const flows = {
    old: [
      {
        t: '11:32',
        m: 100,
        mood: 'Excited',
        say: ['11:32 PM · Bag', 'Her bag says ₹1,199. That’s the number in her head. No sign of delivery costs yet.'],
        scr: (
          <div className="flex flex-col h-full text-[#111111]">
            <div className="flex justify-between text-[11px] font-bold mb-1">
              <span>11:32</span>
              <span>100% 🔋</span>
            </div>
            <div className="text-[9.5px] text-[#D5010F] font-semibold leading-tight border-b border-neutral-200 pb-2 mb-3">
              FLAT 20% OFF FOR MEMBERS | AUTOMATICALLY APPLIED ON CHECKOUT
            </div>
            <h5 className="font-black text-xl tracking-tight mb-3">Shopping bag (1)</h5>
            <div className="flex gap-2.5 items-center mb-3 text-[13px]">
              <div className="w-[50px] h-[60px] rounded bg-gradient-to-br from-[#2c3550] to-[#151a29] shrink-0 flex items-center justify-center text-white text-[10px] font-mono">
                JUMPER
              </div>
              <div>
                <div className="font-bold">Fine-knit jumper</div>
                <div className="text-[12px] text-neutral-500">Dark blue · M</div>
                <div className="font-black mt-0.5">₹1,199.00</div>
              </div>
            </div>
            <div className="mt-auto border-t border-neutral-200 pt-2 space-y-1 text-[13px]">
              <div className="flex justify-between">
                <span>Order value</span>
                <span>₹1,199.00</span>
              </div>
              <div className="flex justify-between font-extrabold border-t border-dashed border-neutral-300 pt-2 text-[15px]">
                <span>Total</span>
                <span>₹1,199.00</span>
              </div>
            </div>
            <div className="mt-3 bg-[#111111] text-white text-center font-bold text-[13px] py-2.5 rounded">
              CHECKOUT
            </div>
          </div>
        )
      },
      {
        t: '11:34',
        m: 78,
        mood: 'Annoyed',
        say: ['11:34 PM · Sign in wall', 'A sign-in wall. 26% of shoppers leave right here.'],
        scr: (
          <div className="flex flex-col h-full text-[#111111]">
            <div className="flex justify-between text-[11px] font-bold mb-1">
              <span>11:34</span>
              <span>98% 🔋</span>
            </div>
            <div className="text-[9.5px] text-[#D5010F] font-semibold leading-tight border-b border-neutral-200 pb-2 mb-3">
              FLAT 20% OFF FOR MEMBERS | AUTOMATICALLY APPLIED ON CHECKOUT
            </div>
            <h5 className="font-black text-xl tracking-tight mb-2">Sign in</h5>
            <p className="text-[12px] text-neutral-600 mb-3">You need an account to continue.</p>
            <div className="border border-neutral-300 rounded p-2 text-[12px] mb-2 text-neutral-500 bg-neutral-50">
              Email: aanya@email.com
            </div>
            <div className="border border-neutral-300 rounded p-2 text-[12px] mb-2 text-neutral-400 bg-neutral-50">
              ••••••••••••
            </div>
            <div className="text-[11px] text-neutral-500 mb-3">Forgot password?</div>
            <div className="mt-auto bg-[#111111] text-white text-center font-bold text-[13px] py-2.5 rounded">
              SIGN IN & CONTINUE
            </div>
          </div>
        )
      },
      {
        t: '11:37',
        m: 52,
        mood: 'Confused',
        say: ['11:37 PM · Form error', 'She hits Save, the page reloads, and only then does it tell her the town has a typo.'],
        scr: (
          <div className="flex flex-col h-full text-[#111111]">
            <div className="flex justify-between text-[11px] font-bold mb-1">
              <span>11:37</span>
              <span>95% 🔋</span>
            </div>
            <div className="text-[9.5px] text-[#D5010F] font-semibold leading-tight border-b border-neutral-200 pb-2 mb-2">
              FLAT 20% OFF FOR MEMBERS | AUTOMATICALLY APPLIED ON CHECKOUT
            </div>
            <h5 className="font-black text-xl tracking-tight mb-2">Billing address</h5>
            <div className="border border-neutral-300 rounded p-1.5 text-[12px] mb-1.5 text-neutral-600">
              Aanya Sharma
            </div>
            <div className="border border-neutral-300 rounded p-1.5 text-[12px] mb-1.5 text-neutral-600">
              14 Rajpur Road
            </div>
            <div className="border border-[#D5010F] text-[#D5010F] rounded p-1.5 text-[12px] mb-1 flex justify-between items-center font-bold">
              <span>Dehradn</span>
              <span>!</span>
            </div>
            <div className="text-[10px] text-[#D5010F] font-bold mb-2">
              Errors found. Please check form and submit again.
            </div>
            <div className="border border-neutral-300 rounded p-1.5 text-[12px] mb-2 text-neutral-600">
              248001
            </div>
            <div className="mt-auto bg-[#111111] text-white text-center font-bold text-[13px] py-2.5 rounded">
              SAVE & CONTINUE
            </div>
          </div>
        )
      },
      {
        t: '11:40',
        m: 12,
        mood: 'Abandoned',
        say: [
          '11:40 PM · Surprise fee',
          '+₹149 out of nowhere. "I didn’t expect these extra charges. I’ll check out later." She never does.'
        ],
        scr: (
          <div className="flex flex-col h-full text-[#111111]">
            <div className="flex justify-between text-[11px] font-bold mb-1">
              <span>11:40</span>
              <span>91% 🔋</span>
            </div>
            <div className="text-[9.5px] text-[#D5010F] font-semibold leading-tight border-b border-neutral-200 pb-2 mb-2">
              FLAT 20% OFF FOR MEMBERS | AUTOMATICALLY APPLIED ON CHECKOUT
            </div>
            <h5 className="font-black text-xl tracking-tight mb-2">Checkout</h5>
            <div className="space-y-1 text-[12px]">
              <div className="flex justify-between">
                <span>Order value</span>
                <span>₹1,199.00</span>
              </div>
              <div className="flex justify-between text-[#D5010F] font-bold">
                <span>+ Standard delivery</span>
                <span>₹149.00</span>
              </div>
              <div className="flex justify-between font-black text-[15px] border-t border-dashed border-neutral-300 pt-1.5 mt-1.5">
                <span>Total</span>
                <span>₹1,348.00</span>
              </div>
            </div>
            <div className="mt-3 p-2 bg-neutral-100 rounded text-[11px] text-neutral-500">
              Delivery takes 3–5 working days
            </div>
            <div className="mt-auto bg-neutral-300 text-neutral-500 text-center font-bold text-[13px] py-2.5 rounded cursor-not-allowed">
              COMPLETE PURCHASE
            </div>
          </div>
        )
      },
      {
        end: true,
        m: 12,
        mood: 'Abandoned',
        say: ['Cart dropped', 'Aanya closed the app. The jumper stays in the warehouse.'],
        scr: (
          <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <svg viewBox="-30 -34 60 64" className="w-16 h-16 mb-3">
              <rect x="-24" y="-20" width="48" height="48" rx="10" fill="#FF9EB1" stroke="#111111" strokeWidth="2.5" />
              <path d="M-12 -20 C-12 -30 12 -30 12 -20" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="-8" cy="-2" r="3" fill="#111111" />
              <circle cx="8" cy="-2" r="3" fill="#111111" />
              <path d="M-9 15 Q0 7 9 15" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M-15 -6 L-7 -3 M15 -6 L7 -3" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <b className="text-xl font-black mb-1">Cart abandoned</b>
            <p className="text-[13px] text-neutral-500 mb-0">Total jump from ₹1,199 to ₹1,348 with forced account & errors broke trust.</p>
          </div>
        )
      }
    ],
    new: [
      {
        t: '11:32',
        m: 100,
        mood: 'Confident',
        say: ['11:32 PM · Bag', 'The bag shows delivery upfront. No surprises waiting at the end.'],
        scr: (
          <div className="flex flex-col h-full text-[#111111]">
            <div className="flex justify-between text-[11px] font-bold mb-1">
              <span>11:32</span>
              <span>100% 🔋</span>
            </div>
            <div className="text-[9.5px] bg-[#86E3A8]/30 text-[#11843b] px-2 py-1 rounded font-bold mb-2">
              FREE SHIPPING ON ORDERS ABOVE ₹1,999
            </div>
            <h5 className="font-black text-xl tracking-tight mb-2">Shopping bag (1)</h5>
            <div className="flex gap-2.5 items-center mb-2 text-[13px]">
              <div className="w-[50px] h-[60px] rounded bg-gradient-to-br from-[#2c3550] to-[#151a29] shrink-0 flex items-center justify-center text-white text-[10px] font-mono">
                JUMPER
              </div>
              <div>
                <div className="font-bold">Fine-knit jumper</div>
                <div className="text-[12px] text-neutral-500">Navy · M · ₹1,199</div>
                <div className="text-[11px] text-[#14833f] font-bold">✓ 20% Member discount applied</div>
              </div>
            </div>
            <div className="mt-auto border-t border-neutral-200 pt-2 space-y-1 text-[12px]">
              <div className="flex justify-between">
                <span>Order value</span>
                <span>₹1,199.00</span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>Standard delivery</span>
                <span>₹149.00</span>
              </div>
              <div className="flex justify-between font-black text-[15px] border-t border-dashed border-neutral-300 pt-1.5 mt-1">
                <span>Total upfront</span>
                <span>₹1,348.00</span>
              </div>
            </div>
            <div className="mt-3 bg-[#D5010F] text-white text-center font-bold text-[13px] py-2.5 rounded">
              CONTINUE AS GUEST →
            </div>
          </div>
        )
      },
      {
        t: '11:33',
        m: 100,
        mood: 'In control',
        say: ['11:33 PM · Inline check', 'Typo caught while typing, and she doesn’t even need an account.'],
        scr: (
          <div className="flex flex-col h-full text-[#111111]">
            <div className="flex justify-between text-[11px] font-bold mb-1">
              <span>11:33</span>
              <span>99% 🔋</span>
            </div>
            <h5 className="font-black text-xl tracking-tight mb-2">Delivery details</h5>
            <div className="border border-[#14833f] rounded p-2 text-[12px] mb-2 flex justify-between items-center bg-[#86E3A8]/10">
              <span>14 Rajpur Road</span>
              <span className="text-[#14833f] font-bold">✓</span>
            </div>
            <div className="border border-[#D5010F] rounded p-2 text-[12px] mb-1 flex justify-between items-center text-[#D5010F]">
              <span>Dehradun</span>
              <span className="text-[10px] font-bold">Autocorrected ✓</span>
            </div>
            <div className="text-[11px] text-neutral-500 mb-2">PIN: 248001 (Dehradun, UK)</div>
            <div className="p-2 bg-neutral-100 rounded text-[11px] text-neutral-700 mb-3 flex items-center gap-1.5">
              <span className="text-base">⚡</span>
              <span>Express delivery: Est. Thu, 28 Nov</span>
            </div>
            <div className="mt-auto bg-[#111111] text-white text-center font-bold text-[13px] py-2.5 rounded">
              CONTINUE TO PAYMENT →
            </div>
          </div>
        )
      },
      {
        t: '11:34',
        m: 100,
        mood: 'Safe',
        say: ['11:34 PM · Review & Pay', 'UPI ready, trusted logos, and each row has its own Edit link.'],
        scr: (
          <div className="flex flex-col h-full text-[#111111]">
            <div className="flex justify-between text-[11px] font-bold mb-1">
              <span>11:34</span>
              <span>98% 🔋</span>
            </div>
            <h5 className="font-black text-xl tracking-tight mb-2">Review & Pay</h5>
            <div className="space-y-1.5 text-[12px] mb-2">
              <div className="flex justify-between items-center p-1.5 bg-neutral-50 rounded border border-neutral-200">
                <span>Deliver to: 14 Rajpur Rd</span>
                <span className="text-[#D5010F] font-bold text-[11px]">Edit</span>
              </div>
              <div className="flex justify-between items-center p-1.5 bg-neutral-50 rounded border border-neutral-200">
                <span>Method: UPI / GPay</span>
                <span className="text-[#D5010F] font-bold text-[11px]">Edit</span>
              </div>
            </div>
            <div className="flex gap-1.5 mb-2">
              <span className="border border-neutral-300 rounded text-[9px] font-extrabold px-1.5 py-0.5">VISA</span>
              <span className="border border-neutral-300 rounded text-[9px] font-extrabold px-1.5 py-0.5">MC</span>
              <span className="border border-neutral-300 rounded text-[9px] font-extrabold px-1.5 py-0.5">RuPay</span>
              <span className="border border-neutral-300 rounded text-[9px] font-extrabold px-1.5 py-0.5 bg-[#86E3A8]/20 text-[#14833f]">
                UPI
              </span>
            </div>
            <div className="mt-auto border-t border-neutral-200 pt-2 flex justify-between font-black text-[15px]">
              <span>Pay total</span>
              <span>₹1,348.00</span>
            </div>
            <div className="mt-2 bg-[#D5010F] text-white text-center font-bold text-[13px] py-2.5 rounded shadow">
              PAY ₹1,348 VIA UPI →
            </div>
          </div>
        )
      },
      {
        end: true,
        m: 100,
        mood: 'Delighted',
        say: ['Order confirmed!', 'Same ₹1,348. Zero surprises. 3 steps.'],
        scr: (
          <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <svg viewBox="-30 -34 60 64" className="w-16 h-16 mb-3">
              <rect x="-24" y="-20" width="48" height="48" rx="10" fill="#86E3A8" stroke="#111111" strokeWidth="2.5" />
              <path d="M-12 -20 C-12 -30 12 -30 12 -20" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="-8" cy="-2" r="3" fill="#111111" />
              <circle cx="8" cy="-2" r="3" fill="#111111" />
              <path d="M-9 9 Q0 17 9 9" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <b className="text-xl font-black mb-1">Order placed! 🎉</b>
            <p className="text-[13px] text-neutral-600 mb-0">Delivery estimate: Thu, 28 Nov to Dehradun. 3 steps, frictionless checkout.</p>
          </div>
        )
      }
    ]
  };

  const currentFlow = flows[simMode];
  const currentStepData = currentFlow[simStep] || currentFlow[0];

  const handleNextStep = () => {
    if (currentStepData.end) {
      setSimMode(simMode === 'old' ? 'new' : 'old');
      setSimStep(0);
    } else {
      setSimStep((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setSimStep(0);
  };

  // Journey Map Data
  const journeyStages = [
    {
      name: 'Awareness',
      score: 90,
      touchpoints: 'Social ads, email, banners',
      feels: 'Excited by visuals and deals',
      pain: 'Too many offers, unclear sale info',
      opp: 'Simpler messaging, clear CTAs'
    },
    {
      name: 'Consideration',
      score: 75,
      touchpoints: 'Product pages, size guides, reviews',
      feels: 'Interested, still evaluating',
      pain: 'Thin details, confusing size guide',
      opp: 'Visual size charts, real-customer photos'
    },
    {
      name: 'Purchase',
      score: 35,
      touchpoints: 'Cart, checkout, payment gateway',
      feels: 'Frustrated when it drags on',
      pain: 'Too many steps, unclear total, no guest checkout',
      opp: '3-step flow, guest checkout, progress bar'
    },
    {
      name: 'Payment',
      score: 55,
      touchpoints: 'Order summary, email confirmation',
      feels: 'Relieved if confirmation is instant',
      pain: 'Slow confirmation, vague success message',
      opp: 'Real-time confirmation, delivery estimate'
    },
    {
      name: 'Retention',
      score: 25,
      touchpoints: 'Order tracking, customer support',
      feels: 'Frustrated by delayed updates',
      pain: 'Slow tracking, delayed support',
      opp: 'Live chat, proactive shipping updates'
    },
    {
      name: 'Advocacy',
      score: 80,
      touchpoints: 'Social media, reviews',
      feels: 'Pleased if quality delivers',
      pain: 'No reward for reviews or referrals',
      opp: 'Loyalty points, referral rewards'
    }
  ];

  // Empathy Tabs Data
  const empathyData = {
    Says: [
      '“The checkout process is confusing.”',
      '“I didn’t expect these extra charges.”',
      '“I’ll check out later.”'
    ],
    Thinks: [
      'Why is the total higher than expected?',
      'Is my payment information safe here?',
      'This is taking too long.'
    ],
    Feels: [
      'Frustrated by delays and complexity',
      'Anxious about payment security',
      'Unsure about hidden costs',
      'Rushed and impatient'
    ],
    Does: [
      'Abandons the cart',
      'Revisits the product later',
      'Searches other websites',
      'Delays the final decision'
    ]
  };

  // Four Promises Data
  const promisesData = [
    {
      badge: 'Promise 1',
      title: 'No surprises',
      bg: '#D5010F',
      text: '#FFFFFF',
      fixes: 'Surprise delivery fee · 48% leave over extra costs',
      desc: 'The bag shows the real total before checkout even starts.',
      points: [
        '“Free shipping above ₹1,999” at the top of the bag',
        'Member discount banner on every screen',
        'Order value and total right above Continue'
      ],
      screens: ['s/7']
    },
    {
      badge: 'Promise 2',
      title: 'Fewer steps',
      bg: '#FFC83D',
      text: '#111111',
      fixes: 'Long, confusing four-step flow',
      desc: 'Bag → details → review. The review screen holds the item, shipping, billing and payment, each with its own Edit.',
      points: ['Guest checkout, no forced sign-up', 'Saved details autofill for members'],
      screens: ['s/7', 's/8', 's/9']
    },
    {
      badge: 'Promise 3',
      title: 'Catch it early',
      bg: '#FF9EB1',
      text: '#111111',
      fixes: 'Errors only after submitting and reloading',
      desc: 'Each field checks itself as you type. A green tick means it’s fine, a red marker shows what to fix.',
      points: [
        'You can’t move on with an address that won’t deliver',
        'No reloads just to find an error'
      ],
      screens: ['s/8']
    },
    {
      badge: 'Promise 4',
      title: 'Trust at pay time',
      bg: '#86E3A8',
      text: '#111111',
      fixes: 'Payment anxiety · 65% look for familiar logos',
      desc: 'Visa, Mastercard, RuPay and UPI sit beside the final button, and UPI is ready to go.',
      points: ['Security and support links next to the last action'],
      screens: ['s/9']
    }
  ];

  // 9 Screens Strip Data
  const finalScreens = [
    { num: '1', title: 'Splash', desc: 'A branded launch before the shopping starts.' },
    { num: '2', title: 'Home', desc: 'Black Friday campaign, with the member offer pinned on top.' },
    { num: '3', title: 'Category', desc: 'Women’s sweaters & cardigans, with sort and filter.' },
    { num: '4', title: 'Product', desc: 'Big imagery, and the colour is clear at a glance.' },
    { num: '5', title: 'Add to bag', desc: 'A sheet confirms price, colour and size.' },
    { num: '6', title: 'Fit & reviews', desc: 'True-to-size and length sliders, 4.6 rating.' },
    { num: '7', title: 'Shopping bag', desc: 'Free-shipping rule, discount and total, before checkout.' },
    { num: '8', title: 'Billing', desc: 'Inline validation: a tick when it’s right, a flag when it’s not.' },
    { num: '9', title: 'Checkout', desc: 'Item, shipping, billing and payment on one screen.' }
  ];

  const themeClass = isLight
    ? 'bg-[#FFFFFF] text-[#111111]'
    : 'bg-[#141413] text-[#F3F2EE]';

  return (
    <div className={`w-full min-h-screen transition-colors duration-300 font-sans selection:bg-[#D5010F] selection:text-white ${themeClass}`}>
      {/* ======================================================== */}
      {/* 1. TOP NAV matching all portfolio case studies (Image 1)  */}
      {/* ======================================================== */}
      <header className="w-full max-w-[1240px] mx-auto px-4 min-[360px]:px-6 sm:px-10 lg:px-12 py-6 sm:py-8 flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          className={`text-[11px] sm:text-sm font-semibold tracking-[0.1em] sm:tracking-[0.16em] uppercase transition-colors cursor-pointer text-left ${
            isLight ? 'text-[#111111] hover:text-[#4F46E5]' : 'text-[#FFFFFF] hover:text-[#818CF8]'
          }`}
        >
          <span className="sm:hidden whitespace-nowrap">MANISH JOSHI</span><span className="hidden sm:inline">MANISH CHANDRA JOSHI</span>
        </button>

        <nav className="flex items-center gap-3 sm:gap-8 shrink-0">
          <button
            onClick={() => {
              if (onNavigateSection) onNavigateSection('work');
              else if (onBack) onBack();
            }}
            className={`text-[11px] sm:text-sm font-medium tracking-[0.1em] sm:tracking-[0.14em] uppercase transition-colors cursor-pointer ${
              isLight ? 'text-[#111111] hover:text-[#4F46E5]' : 'text-[#EEEEEE] hover:text-[#818CF8]'
            }`}
          >
            WORK
          </button>
          <button
            onClick={() => {
              window.history.pushState(null, '', '/about-experience');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
            className={`text-[11px] sm:text-sm font-medium tracking-[0.1em] sm:tracking-[0.14em] uppercase transition-colors cursor-pointer ${
              isLight ? 'text-[#111111] hover:text-[#4F46E5]' : 'text-[#EEEEEE] hover:text-[#818CF8]'
            }`}
          >
            ABOUT
          </button>

          {/* Light / Dark Mode Lever Switch */}
          {onToggleTheme && (
            <div className="flex items-center ml-0 sm:ml-2">
              <LeverSwitch isLight={isLight} onToggle={onToggleTheme} />
            </div>
          )}
        </nav>
      </header>

      {/* ======================================================== */}
      {/* 2. BACK BUTTON (← GO BACK) matching PanDelicious 1:1    */}
      {/* ======================================================== */}
      <div className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pt-2 pb-10">
        <button
          onClick={onBack}
          className={`inline-flex items-center gap-2 text-xs sm:text-sm font-medium tracking-wider uppercase transition-colors group cursor-pointer ${
            isLight ? 'text-[#4338CA] hover:text-[#312E81]' : 'text-[#818CF8] hover:text-[#A5B4FC]'
          }`}
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          <span>GO BACK</span>
        </button>
      </div>

      {/* ======================================================== */}
      {/* 1. HERO BAND (H&M Red with Dot Grid) */}
      {/* ======================================================== */}
      <section className="relative w-full bg-[#D5010F] text-white border-b-[2.5px] border-[#111111] overflow-hidden py-14 sm:py-20 px-6 sm:px-12 bg-[radial-gradient(rgba(255,255,255,0.14)_1.5px,transparent_1.5px)] bg-[size:26px_26px]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <h1 className="font-['Archivo',sans-serif] font-black text-4xl sm:text-6xl lg:text-[68px] leading-[1.02] tracking-[-0.02em] text-white">
              Same jumper. Same price. Way fewer goodbyes.
            </h1>
            <p className="mt-6 text-[#ffe3e5] text-lg sm:text-xl font-normal leading-relaxed max-w-[58ch]">
              Shoppers were filling their bags and walking away at checkout. I redesigned H&M's mobile checkout so the price they see is the price they pay, and nobody gets surprised at 11:40 pm.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#play"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#FFC83D] text-[#111111] font-['Archivo',sans-serif] font-extrabold text-[16px] rounded-xl border-[2.5px] border-[#111111] shadow-[5px_5px_0_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#111111] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_#111111] transition-all"
              >
                Play the checkout →
              </a>
              <a
                href="#fix"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#111111] font-['Archivo',sans-serif] font-extrabold text-[16px] rounded-xl border-[2.5px] border-[#111111] shadow-[5px_5px_0_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#111111] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_#111111] transition-all"
              >
                Skip to the fix
              </a>
            </div>

            {/* Outline Pills */}
            <div className="mt-10 flex flex-wrap gap-2.5">
              {['UX/UI Designer', '6 weeks', 'iOS app', 'Figma', 'Photoshop', 'Concept project'].map((tag, i) => (
                <span
                  key={i}
                  className="px-3.5 py-1.5 rounded-full border-2 border-white text-white text-[13px] font-semibold tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Fan of 3 Phone Cards */}
          <div className="lg:col-span-5 relative flex justify-center items-center h-[420px] sm:h-[480px]">
            <div className="group relative w-full max-w-[480px] h-[380px] sm:h-[420px]">
              {/* Card 1 (Left - Screen 8) */}
              <div className="absolute left-[5%] top-1/2 -translate-y-1/2 w-[160px] sm:w-[190px] aspect-[640/1387] rounded-3xl border-[3px] border-[#111111] overflow-hidden bg-white shadow-[7px_7px_0_#111111] -rotate-9 transition-transform duration-500 ease-out group-hover:-rotate-12 group-hover:-translate-x-3 group-hover:-translate-y-[52%]">
                <img src="/images/s/8.jpg" alt="Billing screen" className="w-full h-full object-cover object-top" />
              </div>

              {/* Card 3 (Right - Screen 7) */}
              <div className="absolute right-[5%] top-1/2 -translate-y-1/2 w-[160px] sm:w-[190px] aspect-[640/1387] rounded-3xl border-[3px] border-[#111111] overflow-hidden bg-white shadow-[7px_7px_0_#111111] rotate-9 transition-transform duration-500 ease-out group-hover:rotate-12 group-hover:translate-x-3 group-hover:-translate-y-[52%]">
                <img src="/images/s/7.jpg" alt="Shopping bag screen" className="w-full h-full object-cover object-top" />
              </div>

              {/* Card 2 (Centre - Screen 9) */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[170px] sm:w-[200px] aspect-[640/1387] rounded-3xl border-[3px] border-[#111111] overflow-hidden bg-white shadow-[7px_7px_0_#111111] z-10 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-[54%]">
                <img src="/images/s/9.jpg" alt="Checkout screen" className="w-full h-full object-cover object-top" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. MARQUEE STRIP (Endless Seamless Infinite Loop)          */}
      {/* ======================================================== */}
      <div className="w-full bg-[#111111] text-[#FAF8F5] border-b-[2.5px] border-[#111111] py-3.5 overflow-hidden select-none">
        <motion.div
          className="flex whitespace-nowrap will-change-transform font-['Archivo',sans-serif] font-black text-[18px] sm:text-[20px] uppercase tracking-wide"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            repeat: Infinity,
            repeatType: 'loop',
            duration: 22,
            ease: 'linear',
          }}
        >
          {/* Half 1 */}
          <div className="flex shrink-0 items-center gap-6 sm:gap-8 pr-6 sm:pr-8">
            <span>NO SURPRISE FEES <span className="text-[#D5010F]">✦</span> 3 STEPS, NOT 4 <span className="text-[#D5010F]">✦</span> GUEST CHECKOUT <span className="text-[#D5010F]">✦</span> ERRORS CAUGHT WHILE TYPING <span className="text-[#D5010F]">✦</span> UPI READY <span className="text-[#D5010F]">✦</span> LOGOS YOU TRUST <span className="text-[#D5010F]">✦</span></span>
            <span>NO SURPRISE FEES <span className="text-[#D5010F]">✦</span> 3 STEPS, NOT 4 <span className="text-[#D5010F]">✦</span> GUEST CHECKOUT <span className="text-[#D5010F]">✦</span> ERRORS CAUGHT WHILE TYPING <span className="text-[#D5010F]">✦</span> UPI READY <span className="text-[#D5010F]">✦</span> LOGOS YOU TRUST <span className="text-[#D5010F]">✦</span></span>
          </div>
          {/* Half 2 (Exact Duplicate for Seamless Loop) */}
          <div className="flex shrink-0 items-center gap-6 sm:gap-8 pr-6 sm:pr-8">
            <span>NO SURPRISE FEES <span className="text-[#D5010F]">✦</span> 3 STEPS, NOT 4 <span className="text-[#D5010F]">✦</span> GUEST CHECKOUT <span className="text-[#D5010F]">✦</span> ERRORS CAUGHT WHILE TYPING <span className="text-[#D5010F]">✦</span> UPI READY <span className="text-[#D5010F]">✦</span> LOGOS YOU TRUST <span className="text-[#D5010F]">✦</span></span>
            <span>NO SURPRISE FEES <span className="text-[#D5010F]">✦</span> 3 STEPS, NOT 4 <span className="text-[#D5010F]">✦</span> GUEST CHECKOUT <span className="text-[#D5010F]">✦</span> ERRORS CAUGHT WHILE TYPING <span className="text-[#D5010F]">✦</span> UPI READY <span className="text-[#D5010F]">✦</span> LOGOS YOU TRUST <span className="text-[#D5010F]">✦</span></span>
          </div>
        </motion.div>
      </div>

      {/* ======================================================== */}
      {/* 3. #reel: 36-SECOND PROMO AD */}
      {/* ======================================================== */}
      <section id="reel" className="max-w-[1200px] mx-auto py-20 px-6 sm:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Left: 9:16 Video Frame */}
        <div className="md:col-span-5 flex justify-center">
          <div className="w-[min(340px,85vw)] aspect-[9/16] border-[4px] border-[#111111] rounded-[36px] overflow-hidden bg-black shadow-[10px_10px_0_#D5010F] -rotate-3 transition-transform hover:rotate-0 duration-300">
            <video
              ref={videoRef}
              src="/images/reel.mp4"
              poster="/images/reel-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover block"
            />
          </div>
        </div>

        {/* Right: Copy & Controls */}
        <div className="md:col-span-7 flex flex-col items-start text-left">
          <span className="font-mono text-[13px] tracking-[0.22em] uppercase font-bold text-[#C32922] mb-3">
            The 36-Second Ad
          </span>
          <h2 className="font-['Archivo',sans-serif] font-black text-3xl sm:text-5xl tracking-tight leading-tight mb-4">
            No time? Watch the ad.
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#4a4744] dark:text-[#bdb8b1] max-w-[60ch] mb-6">
            The redesign told like a product launch: shopping simplified, <strong>no surprises</strong> in the bag, mistakes <strong>caught as you type</strong>, and <strong>checkout done in three steps</strong>.
          </p>

          {/* Chips */}
          <div className="flex flex-wrap gap-2.5 mb-8">
            {[
              'Bag. Details. Pay.',
              'Shopping. Simplified.',
              'Fits. Spot on.',
              'No surprises.',
              'Caught as you type.',
              'Three steps.',
              'Checkout. Done.'
            ].map((chip, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-full border-2 border-[#111111] bg-white dark:bg-[#1e1e1c] text-[#111111] dark:text-[#F2EFEA] text-[13px] font-bold shadow-sm"
              >
                {chip}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={toggleVideoPlay}
              className="px-6 py-3 rounded-xl border-[2.5px] border-[#111111] bg-white dark:bg-[#1e1e1c] text-[#111111] dark:text-white font-['Archivo',sans-serif] font-extrabold text-[15px] shadow-[4px_4px_0_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111111] cursor-pointer"
            >
              {isVideoPlaying ? '❚❚ Pause' : '▶ Play reel'}
            </button>
            <button
              onClick={toggleVideoSound}
              className="px-6 py-3 rounded-xl border-[2.5px] border-[#111111] bg-[#FFC83D] text-[#111111] font-['Archivo',sans-serif] font-extrabold text-[15px] shadow-[4px_4px_0_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111111] cursor-pointer"
            >
              {isVideoMuted ? '♪ Sound on' : '♪ Sound off'}
            </button>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. #play: INTERACTIVE CHECKOUT SIMULATOR */}
      {/* ======================================================== */}
      <section id="play" className="max-w-[1200px] mx-auto py-20 px-6 sm:px-12 border-t-[2.5px] border-[#111111]/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: The Story */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <span className="font-mono text-[13px] tracking-[0.22em] uppercase font-bold text-[#C32922] mb-3">
              The Story
            </span>
            <h2 className="font-['Archivo',sans-serif] font-black text-3xl sm:text-5xl tracking-tight leading-tight mb-4">
              Meet Aanya. She's one tap from buying.
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#4a4744] dark:text-[#bdb8b1] mb-4">
              Aanya is 24, lives in Dehradun and shops on her phone on breaks and late at night. It's 11:32 pm and a navy jumper has been in her bag all day.
            </p>
            <p className="text-base sm:text-lg leading-relaxed font-bold text-[#111111] dark:text-white mb-4">
              Play her checkout twice. First the original flow, then my redesign. Keep an eye on her mood.
            </p>
            <p className="text-[13px] text-neutral-500 italic">
              A scripted demo built from the persona, the survey and H&M's live checkout (₹1,199 item, ₹149 delivery).
            </p>
          </div>

          {/* Right: Phone Simulator & Controls */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            {/* Phone Screen Mockup */}
            <div className="sm:col-span-6 flex justify-center">
              <div className="w-[min(290px,80vw)] border-[3px] border-[#111111] rounded-[38px] bg-white p-3 shadow-[8px_8px_0_#111111]">
                <div className="border-[2px] border-[#111111] rounded-[28px] min-h-[460px] p-4 flex flex-col bg-white overflow-hidden text-[#111111]">
                  {currentStepData.scr}
                </div>
              </div>
            </div>

            {/* Simulator Controls & Mood Meter */}
            <div className="sm:col-span-6 flex flex-col gap-4">
              {/* Flow Selector */}
              <div className="flex border-[2.5px] border-[#111111] rounded-xl overflow-hidden shadow-[3px_3px_0_#111111] bg-white dark:bg-[#1e1e1c]">
                <button
                  onClick={() => {
                    setSimMode('old');
                    setSimStep(0);
                  }}
                  className={`flex-1 py-3 text-sm font-extrabold transition-colors cursor-pointer ${
                    simMode === 'old' ? 'bg-[#111111] text-white' : 'bg-transparent text-[#111111] dark:text-white'
                  }`}
                >
                  Original
                </button>
                <button
                  onClick={() => {
                    setSimMode('new');
                    setSimStep(0);
                  }}
                  className={`flex-1 py-3 text-sm font-extrabold transition-colors cursor-pointer ${
                    simMode === 'new' ? 'bg-[#111111] text-white' : 'bg-transparent text-[#111111] dark:text-white'
                  }`}
                >
                  Redesign
                </button>
              </div>

              {/* Mood Meter Card */}
              <div className="p-4 rounded-2xl border-[2.5px] border-[#111111] bg-white dark:bg-[#1e1e1c] shadow-[4px_4px_0_#111111]">
                <div className="flex items-center gap-3 font-extrabold">
                  {/* SVG Shopping Bag Mascot */}
                  <svg viewBox="-30 -34 60 64" className="w-12 h-12 shrink-0">
                    <rect
                      x="-24"
                      y="-20"
                      width="48"
                      height="48"
                      rx="10"
                      fill={currentStepData.m > 70 ? '#86E3A8' : currentStepData.m > 40 ? '#FFC83D' : '#FF9EB1'}
                      stroke="#111111"
                      strokeWidth="2.5"
                    />
                    <path d="M-12 -20 C-12 -30 12 -30 12 -20" fill="none" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="-8" cy="-2" r="3" fill="#111111" />
                    <circle cx="8" cy="-2" r="3" fill="#111111" />
                    <path
                      d={currentStepData.m > 70 ? 'M-9 9 Q0 17 9 9' : currentStepData.m > 40 ? 'M-8 12 L8 12' : 'M-9 15 Q0 7 9 15'}
                      fill="none"
                      stroke="#111111"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    {currentStepData.m <= 40 && (
                      <path d="M-15 -6 L-7 -3 M15 -6 L7 -3" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
                    )}
                  </svg>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-neutral-500 font-mono">Aanya's Mood</div>
                    <div className="text-lg font-black">{currentStepData.mood}</div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="h-3.5 border-2 border-[#111111] rounded-full mt-3 overflow-hidden bg-white">
                  <div
                    className="h-full transition-all duration-500"
                    style={{
                      width: `${currentStepData.m}%`,
                      backgroundColor: currentStepData.m > 70 ? '#86E3A8' : currentStepData.m > 40 ? '#FFC83D' : '#FF6B7A'
                    }}
                  />
                </div>
              </div>

              {/* Narration Card */}
              <div className="p-4 rounded-2xl border-[2.5px] border-[#111111] bg-white dark:bg-[#1e1e1c] shadow-[4px_4px_0_#111111] min-h-[110px]">
                <b className="block text-[12px] uppercase tracking-wider text-[#D5010F] font-mono mb-1">
                  {currentStepData.say[0]}
                </b>
                <p className="text-[14px] leading-snug text-[#4a4744] dark:text-[#bdb8b1] mb-0">
                  {currentStepData.say[1]}
                </p>
              </div>

              {/* Next & Replay Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handleNextStep}
                  className="flex-1 py-3 px-4 rounded-xl border-[2.5px] border-[#111111] bg-[#D5010F] text-white font-['Archivo',sans-serif] font-extrabold text-[14px] shadow-[4px_4px_0_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111111] cursor-pointer"
                >
                  {currentStepData.end ? (simMode === 'old' ? 'Try the redesign →' : 'Play original again') : 'Next step →'}
                </button>
                <button
                  onClick={handleReset}
                  className="py-3 px-4 rounded-xl border-[2.5px] border-[#111111] bg-white dark:bg-[#1e1e1c] text-[#111111] dark:text-white font-['Archivo',sans-serif] font-extrabold text-[14px] shadow-[4px_4px_0_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111111] cursor-pointer"
                >
                  Replay
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. STATS: 4 3D FLIP CARDS */}
      {/* ======================================================== */}
      <section className="max-w-[1200px] mx-auto py-20 px-6 sm:px-12 border-t-[2.5px] border-[#111111]/15">
        <div className="text-center max-w-[700px] mx-auto mb-12">
          <span className="font-mono text-[13px] tracking-[0.22em] uppercase font-bold text-[#C32922] mb-3 inline-block">
            It's Not Just Aanya
          </span>
          <h2 className="font-['Archivo',sans-serif] font-black text-3xl sm:text-5xl tracking-tight leading-tight mb-3">
            Flip the cards. Meet the pattern.
          </h2>
          <p className="text-base sm:text-lg text-[#4a4744] dark:text-[#bdb8b1]">
            Industry studies and my own survey said the same thing: people don't leave because they've changed their mind. Checkout gives them a reason to.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              bg: '#D5010F',
              text: 'white',
              title: 'Surprise costs',
              stat: '48%',
              desc: 'of shoppers abandon carts because of extra costs like shipping and tax.',
              source: 'Industry research'
            },
            {
              bg: '#FFC83D',
              text: '#111111',
              title: 'Forced sign-up',
              stat: '26%',
              desc: 'leave when they’re forced to create an account just to pay.',
              source: 'Industry research'
            },
            {
              bg: '#FF9EB1',
              text: '#111111',
              title: 'Transparency',
              stat: '90%',
              desc: 'of people I surveyed want to see the full cost upfront.',
              source: 'Project survey'
            },
            {
              bg: '#86E3A8',
              text: '#111111',
              title: 'Trust',
              stat: '65%',
              desc: 'look for familiar payment logos before they’ll trust a site.',
              source: 'Project survey'
            }
          ].map((card, idx) => (
            <div
              key={idx}
              onClick={() => toggleFlip(idx)}
              className="relative h-[290px] cursor-pointer select-none [perspective:1000px]"
            >
              <div
                className={`relative w-full h-full duration-500 [transform-style:preserve-3d] ${
                  flippedCards[idx] ? '[transform:rotateY(180deg)]' : ''
                }`}
              >
                {/* Front Side */}
                <div
                  className="absolute inset-0 border-[2.5px] border-[#111111] rounded-2xl p-6 flex flex-col justify-between shadow-[5px_5px_0_#111111] [backface-visibility:hidden]"
                  style={{ backgroundColor: card.bg, color: card.text }}
                >
                  <span className="text-[13px] font-mono uppercase tracking-wider font-bold opacity-90">
                    {card.title}
                  </span>
                  <div className="font-['Archivo',sans-serif] font-black text-6xl tracking-tight">
                    {card.stat}
                  </div>
                  <div className="text-[12px] font-bold opacity-80 flex items-center gap-1">
                    <span>Tap to flip</span>
                    <span>↻</span>
                  </div>
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 border-[2.5px] border-[#111111] rounded-2xl p-6 flex flex-col justify-between bg-white dark:bg-[#1e1e1c] text-[#111111] dark:text-[#F2EFEA] shadow-[5px_5px_0_#111111] [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <p className="text-[15px] font-bold leading-relaxed">{card.desc}</p>
                  <div className="text-[12px] font-mono text-neutral-400 uppercase tracking-wider">
                    {card.source}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* The Challenge Card */}
        <div className="mt-14 p-8 sm:p-12 rounded-3xl border-[2.5px] border-[#111111] bg-[#111111] text-white shadow-[8px_8px_0_#D5010F]">
          <span className="font-mono text-[13px] tracking-[0.22em] uppercase font-bold text-[#ff7b74] mb-3 block">
            The Challenge
          </span>
          <h3 className="font-['Archivo',sans-serif] font-black text-2xl sm:text-4xl leading-tight max-w-[28ch]">
            How might we make H&M's checkout feel fast, honest and safe, so people finish what they started?
          </h3>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. #research: FIELD RESEARCH & HEATMAP */}
      {/* ======================================================== */}
      <section id="research" className="max-w-[1200px] mx-auto py-20 px-6 sm:px-12 border-t-[2.5px] border-[#111111]/15">
        <div className="text-center max-w-[700px] mx-auto mb-10">
          <span className="font-mono text-[13px] tracking-[0.22em] uppercase font-bold text-[#C32922] mb-3 inline-block">
            Research
          </span>
          <h2 className="font-['Archivo',sans-serif] font-black text-3xl sm:text-5xl tracking-tight leading-tight mb-3">
            I went where the shoppers are.
          </h2>
          <p className="text-base sm:text-lg text-[#4a4744] dark:text-[#bdb8b1]">
            I talked to shoppers outside an H&M store, ran a survey, read the reviews and put the existing checkout under a heatmap.
          </p>
        </div>

        {/* Method Chips */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {[
            'Field interviews',
            'Survey',
            'Heatmap',
            'Review analysis',
            'Journey map',
            'Empathy map',
            'Comparative analysis',
            'Benchmarking'
          ].map((m, i) => (
            <span
              key={i}
              className="px-4 py-1.5 rounded-full border-2 border-[#111111] bg-white dark:bg-[#1e1e1c] text-[#111111] dark:text-[#F2EFEA] text-[13px] font-bold shadow-sm"
            >
              {m}
            </span>
          ))}
        </div>

        {/* Dual Photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          <div className="rounded-2xl border-[2.5px] border-[#111111] overflow-hidden bg-white dark:bg-[#1e1e1c] shadow-[5px_5px_0_#111111]">
            <img src="/images/field.jpg" alt="Field research" className="w-full h-auto object-cover" />
            <div className="p-4 text-sm text-[#4a4744] dark:text-[#bdb8b1] border-t-[2.5px] border-[#111111]">
              Field interviews outside an H&M store, plus survey and review notes.
            </div>
          </div>
          <div className="rounded-2xl border-[2.5px] border-[#111111] overflow-hidden bg-white dark:bg-[#1e1e1c] shadow-[5px_5px_0_#111111]">
            <img src="/images/heatmap.jpg" alt="Heatmap" className="w-full h-auto object-cover" />
            <div className="p-4 text-sm text-[#4a4744] dark:text-[#bdb8b1] border-t-[2.5px] border-[#111111]">
              Attention on the old checkout piles up on the back link, the address form and the greyed-out pay button.
            </div>
          </div>
        </div>

        {/* Interactive Journey Map */}
        <div className="p-6 sm:p-10 rounded-3xl border-[2.5px] border-[#111111] bg-white dark:bg-[#1e1e1c] shadow-[6px_6px_0_#111111]">
          <h3 className="font-['Archivo',sans-serif] font-black text-2xl mb-1">Tap through the journey</h3>
          <p className="text-sm text-neutral-500 mb-6">Six stages from the journey map. The red dots are where carts get dropped.</p>

          {/* Stage Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 mb-8">
            {journeyStages.map((stg, i) => (
              <button
                key={i}
                onClick={() => setActiveStage(i)}
                className={`py-3 px-2 rounded-xl border-[2.5px] border-[#111111] font-bold text-xs flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeStage === i
                    ? 'bg-[#111111] text-white shadow-[3px_3px_0_#111111]'
                    : stg.score < 50
                    ? 'bg-[#FF9EB1]/30 text-[#111111] dark:text-white'
                    : 'bg-white dark:bg-[#181715] text-[#111111] dark:text-white'
                }`}
              >
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    stg.score < 50 ? 'bg-[#D5010F]' : 'bg-[#86E3A8]'
                  }`}
                />
                <span>{stg.name}</span>
              </button>
            ))}
          </div>

          {/* Stage Detail Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-2xl border-2 border-[#111111] bg-[#FAF8F5] dark:bg-[#121211]">
            <div>
              <div className="text-xs uppercase font-mono tracking-wider font-bold text-[#C32922] mb-1">Touchpoints</div>
              <div className="text-sm font-semibold">{journeyStages[activeStage].touchpoints}</div>
            </div>
            <div>
              <div className="text-xs uppercase font-mono tracking-wider font-bold text-[#C32922] mb-1">She Feels</div>
              <div className="text-sm font-semibold">{journeyStages[activeStage].feels}</div>
            </div>
            <div>
              <div className="text-xs uppercase font-mono tracking-wider font-bold text-[#C32922] mb-1">Pain Point</div>
              <div className="text-sm font-semibold text-[#D5010F]">{journeyStages[activeStage].pain}</div>
            </div>
            <div>
              <div className="text-xs uppercase font-mono tracking-wider font-bold text-[#C32922] mb-1">Opportunity</div>
              <div className="text-sm font-semibold text-[#14833f]">{journeyStages[activeStage].opp}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 7. PERSONA & BENCHMARKING */}
      {/* ======================================================== */}
      <section className="max-w-[1200px] mx-auto py-20 px-6 sm:px-12 border-t-[2.5px] border-[#111111]/15">
        <div className="text-center max-w-[700px] mx-auto mb-12">
          <span className="font-mono text-[13px] tracking-[0.22em] uppercase font-bold text-[#C32922] mb-3 inline-block">
            Persona
          </span>
          <h2 className="font-['Archivo',sans-serif] font-black text-3xl sm:text-5xl tracking-tight leading-tight mb-3">
            One shopper to design for.
          </h2>
          <p className="text-base sm:text-lg text-[#4a4744] dark:text-[#bdb8b1]">
            Every screen had to pass one test: would this have kept Aanya at 11:40 pm?
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Aanya Persona Card */}
          <div className="lg:col-span-5 rounded-3xl border-[2.5px] border-[#111111] bg-[#D5010F] text-white p-7 shadow-[6px_6px_0_#111111] -rotate-1">
            <div className="w-full aspect-square rounded-2xl border-2 border-[#111111] overflow-hidden mb-6 bg-white">
              <img src="/images/aanya.jpg" alt="Aanya Sharma" className="w-full h-full object-cover" />
            </div>
            <h3 className="font-['Archivo',sans-serif] font-black text-3xl text-white mb-2">Aanya Sharma, 24</h3>
            <p className="text-sm text-[#ffe3e5] mb-4">Graphic Designer · Dehradun · Buys 2–3 fashion items/month</p>
            <div className="space-y-2 text-sm border-t border-white/20 pt-4">
              <div className="flex justify-between">
                <span className="font-bold">Device:</span>
                <span>iPhone 14 (Mobile only)</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Payment:</span>
                <span>Google Pay / UPI</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold">Habit:</span>
                <span>Browses on commute & late nights</span>
              </div>
            </div>
          </div>

          {/* Empathy Mapping Tabs */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl border-[2.5px] border-[#111111] bg-white dark:bg-[#1e1e1c] shadow-[6px_6px_0_#111111]">
            <h3 className="font-['Archivo',sans-serif] font-black text-2xl mb-4">Empathy Mapping</h3>
            {/* Tabs */}
            <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-6">
              {['Says', 'Thinks', 'Feels', 'Does'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveEmpathyTab(tab)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border-2 border-[#111111] font-bold text-sm transition-all cursor-pointer ${
                    activeEmpathyTab === tab ? 'bg-[#111111] text-white' : 'bg-transparent text-[#111111] dark:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* List */}
            <div className="space-y-3 mb-8">
              {empathyData[activeEmpathyTab].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border-2 border-[#111111] bg-[#FAF8F5] dark:bg-[#121211] font-semibold text-sm"
                >
                  {item}
                </div>
              ))}
            </div>

            {/* Needs Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t-2 border-[#111111]/20 pt-6">
              <div className="p-4 rounded-xl border-2 border-[#111111] bg-[#FFC83D]/20">
                <b className="block text-xs uppercase font-mono tracking-wider text-[#111111] mb-1">Core Need</b>
                <span className="text-sm font-bold text-[#111111]">Zero price surprises. Real total shown upfront.</span>
              </div>
              <div className="p-4 rounded-xl border-2 border-[#111111] bg-[#86E3A8]/20">
                <b className="block text-xs uppercase font-mono tracking-wider text-[#111111] mb-1">Checkout Goal</b>
                <span className="text-sm font-bold text-[#111111]">Guest checkout + 3 steps max with UPI.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Benchmarking Photo */}
        <div className="mt-14 rounded-3xl border-[2.5px] border-[#111111] overflow-hidden bg-white dark:bg-[#1e1e1c] shadow-[6px_6px_0_#111111]">
          <img src="/images/benchmark.jpg" alt="Competitor Benchmarking" className="w-full h-auto object-cover" />
          <div className="p-5 text-sm text-[#4a4744] dark:text-[#bdb8b1] border-t-[2.5px] border-[#111111] flex flex-col sm:flex-row justify-between gap-2">
            <b>Comparative Benchmarking: Zara vs H&M vs Uniqlo vs ASOS</b>
            <span>H&M scored lowest in upfront fee clarity & guest checkout ease.</span>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 8. #fix: THE FOUR PROMISES (Interactive Tabs) */}
      {/* ======================================================== */}
      <section id="fix" className="max-w-[1200px] mx-auto py-20 px-6 sm:px-12 border-t-[2.5px] border-[#111111]/15">
        <div className="text-center max-w-[700px] mx-auto mb-12">
          <span className="font-mono text-[13px] tracking-[0.22em] uppercase font-bold text-[#C32922] mb-3 inline-block">
            The Solution
          </span>
          <h2 className="font-['Archivo',sans-serif] font-black text-3xl sm:text-5xl tracking-tight leading-tight mb-3">
            Four promises. One checkout.
          </h2>
          <p className="text-base sm:text-lg text-[#4a4744] dark:text-[#bdb8b1]">
            Every screen was rebuilt around four non-negotiable promises to shoppers like Aanya.
          </p>
        </div>

        {/* Promise Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {promisesData.map((p, i) => (
            <button
              key={i}
              onClick={() => setActivePromise(i)}
              className={`p-4 rounded-2xl border-[2.5px] border-[#111111] text-left transition-all cursor-pointer ${
                activePromise === i
                  ? 'shadow-[6px_6px_0_#111111] -translate-y-1'
                  : 'shadow-[3px_3px_0_#111111] opacity-75 hover:opacity-100'
              }`}
              style={{ backgroundColor: p.bg, color: p.text }}
            >
              <div className="text-xs uppercase font-mono font-bold tracking-wider opacity-80">{p.badge}</div>
              <div className="font-['Archivo',sans-serif] font-black text-lg sm:text-xl mt-1">{p.title}</div>
            </button>
          ))}
        </div>

        {/* Promise View Showcase */}
        <div className="p-8 sm:p-12 rounded-3xl border-[2.5px] border-[#111111] bg-white dark:bg-[#1e1e1c] shadow-[8px_8px_0_#111111] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start">
            <span
              className="px-3.5 py-1 rounded-full text-xs font-mono uppercase font-bold border-2 border-[#111111] mb-4"
              style={{
                backgroundColor: promisesData[activePromise].bg,
                color: promisesData[activePromise].text
              }}
            >
              {promisesData[activePromise].badge}
            </span>
            <h3 className="font-['Archivo',sans-serif] font-black text-3xl sm:text-4xl mb-3">
              {promisesData[activePromise].title}
            </h3>
            <div className="inline-block px-3 py-1 bg-neutral-100 dark:bg-neutral-800 rounded text-xs font-bold text-[#D5010F] mb-4">
              Fixes: {promisesData[activePromise].fixes}
            </div>
            <p className="text-base sm:text-lg text-[#4a4744] dark:text-[#bdb8b1] leading-relaxed mb-6">
              {promisesData[activePromise].desc}
            </p>
            <ul className="space-y-2.5 text-sm sm:text-base font-semibold">
              {promisesData[activePromise].points.map((pt, idx) => (
                <li key={idx} className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#D5010F]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 flex justify-center gap-3">
            {promisesData[activePromise].screens.map((scr, idx) => (
              <div
                key={idx}
                className="w-[180px] sm:w-[220px] aspect-[640/1387] rounded-3xl border-[3px] border-[#111111] overflow-hidden bg-white shadow-[6px_6px_0_#111111]"
              >
                <img src={`/images/${scr}.jpg`} alt="Screen mockup" className="w-full h-full object-cover object-top" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 9. PROCESS & 6-WEEK TIMELINE */}
      {/* ======================================================== */}
      <section className="max-w-[1200px] mx-auto py-20 px-6 sm:px-12 border-t-[2.5px] border-[#111111]/15">
        <div className="text-center max-w-[700px] mx-auto mb-14">
          <span className="font-mono text-[13px] tracking-[0.22em] uppercase font-bold text-[#C32922] mb-3 inline-block">
            Process
          </span>
          <h2 className="font-['Archivo',sans-serif] font-black text-3xl sm:text-5xl tracking-tight leading-tight mb-3">
            Six weeks. Five stages.
          </h2>
          <p className="text-base sm:text-lg text-[#4a4744] dark:text-[#bdb8b1]">
            From walking outside H&M stores to shipping an interactive Figma prototype.
          </p>
        </div>

        {/* Process Visuals Grid with Click to View Full Pic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {processVisuals.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setLightboxIndex(idx)}
              className="group relative rounded-2xl border-[2.5px] border-[#111111] overflow-hidden bg-white dark:bg-[#1e1e1c] shadow-[5px_5px_0_#111111] hover:-translate-y-1.5 hover:shadow-[8px_8px_0_#111111] transition-all cursor-pointer"
            >
              <div className="relative w-full h-52 sm:h-56 overflow-hidden bg-black/5 dark:bg-black/40">
                <img
                  src={`/images/${item.img}`}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                {/* Hover overlay hint */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 text-white font-bold text-xs sm:text-sm tracking-wide p-3 text-center">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shadow-lg border border-white/30">
                    <ZoomIn size={20} className="animate-pulse" />
                  </div>
                  <span>Click to view full image in HD</span>
                </div>

                {/* Floating Expand Icon badge */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/80 backdrop-blur-md text-white border border-white/20 flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#D5010F] transition-all shadow-md">
                  <Maximize2 size={13} />
                </div>
              </div>

              <div className="p-4 border-t-2 border-[#111111] flex items-center justify-between bg-white dark:bg-[#1e1e1c]">
                <span className="text-xs sm:text-sm font-bold text-[#111111] dark:text-white truncate pr-2">
                  {item.label}
                </span>
                <span className="text-[11px] font-mono text-[#D5010F] font-bold group-hover:underline shrink-0">
                  Full Pic ↗
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 10. 9-SCREEN PINNED HORIZONTAL SCROLL GALLERY            */}
      {/* ======================================================== */}
      <section
        ref={pinnedGalleryRef}
        className="relative w-full border-t-[2.5px] border-[#111111]/15"
        style={{ height: '360vh' }}
      >
        {/* Sticky Viewport Stage */}
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between py-6 sm:py-8 px-4 sm:px-8 lg:px-12 overflow-hidden bg-inherit">
          {/* Top Bar with Header & Progress Pill */}
          <div className="max-w-[1240px] w-full mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 shrink-0 z-20">
            <div>
              <span className="font-mono text-[13px] tracking-[0.22em] uppercase font-bold text-[#C32922] mb-1 block">
                The Redesign
              </span>
              <h2 className="font-['Archivo',sans-serif] font-black text-2xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
                All 9 screens, start to checkout.
              </h2>
            </div>

            {/* Scroll Progress Indicator & Counter */}
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-black text-[#D5010F]">
                    Screen 0{activeScreenIndex}
                  </span>
                  <span className="font-mono text-xs text-neutral-400">/ 09</span>
                </div>
                <div className="w-36 sm:w-48 h-2 rounded-full border border-[#111111] bg-white dark:bg-neutral-800 overflow-hidden mt-1 shadow-inner">
                  <div
                    className="h-full bg-[#D5010F] transition-all duration-150 rounded-full"
                    style={{ width: `${(activeScreenIndex / 9) * 100}%` }}
                  />
                </div>
              </div>

              {/* Scroll Down Hint Badge */}
              <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#111111] bg-white dark:bg-[#1e1e1c] text-[11px] font-mono font-bold shadow-[2px_2px_0_#111111]">
                <span>Scroll to glide</span>
                <span className="text-[#D5010F]">↓</span>
              </div>
            </div>
          </div>

          {/* Center: Motion Horizontal Track Driven by Vertical Scroll */}
          <div className="relative w-full overflow-hidden flex-1 flex items-center my-auto">
            <motion.div
              ref={screensTrackRef}
              style={{ x: screensX }}
              className="flex gap-6 sm:gap-8 items-center will-change-transform pl-2 sm:pl-6 pr-16"
            >
              {finalScreens.map((s, i) => (
                <div
                  key={i}
                  className="w-[250px] sm:w-[285px] md:w-[310px] shrink-0 rounded-2xl border-[2.5px] border-[#111111] bg-white dark:bg-[#1e1e1c] shadow-[6px_6px_0_#111111] overflow-hidden flex flex-col select-none"
                >
                  <div className="p-3 sm:p-4 bg-neutral-100 dark:bg-neutral-900 flex justify-center items-center">
                    <div className="w-[170px] sm:w-[190px] md:w-[205px] aspect-[640/1387] rounded-2xl border-2 border-[#111111] overflow-hidden bg-white shadow-sm shrink-0">
                      <img
                        src={`/images/s/${s.num}.jpg`}
                        alt={s.title}
                        className="w-full h-full object-cover object-top pointer-events-none"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="p-4 sm:p-5 border-t-[2.5px] border-[#111111] bg-white dark:bg-[#1e1e1c] flex-1 flex flex-col justify-between">
                    <div>
                      <div className="font-['Archivo',sans-serif] font-black text-base sm:text-lg text-[#111111] dark:text-white mb-1">
                        {i + 1}. {s.title}
                      </div>
                      <div className="text-xs sm:text-sm text-[#4a4744] dark:text-[#bdb8b1] leading-snug">
                        {s.desc}
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-neutral-400">
                      <span>Screen 0{s.num}</span>
                      <span className="text-[#D5010F] font-bold">iOS Redesign</span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Bottom Bar: Flow summary & status */}
          <div className="max-w-[1240px] w-full mx-auto flex justify-between items-center text-[11px] sm:text-xs font-mono text-neutral-500 shrink-0 pt-2 border-t border-[#111111]/10">
            <span className="truncate pr-2">
              Flow: 1. Splash &rarr; 5. Add to Bag &rarr; 8. Address Check &rarr; 9. 1-Tap Pay
            </span>
            <span className="shrink-0 text-[#D5010F] font-bold">
              {activeScreenIndex === 9 ? 'Complete ✓ Scroll for FAQ ↓' : 'Vertical scroll glides screens →'}
            </span>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 11. FAQ ACCORDION */}
      {/* ======================================================== */}
      <section className="max-w-[900px] mx-auto py-20 px-6 sm:px-12 border-t-[2.5px] border-[#111111]/15">
        <div className="text-center mb-12">
          <span className="font-mono text-[13px] tracking-[0.22em] uppercase font-bold text-[#C32922] mb-3 inline-block">
            FAQ
          </span>
          <h2 className="font-['Archivo',sans-serif] font-black text-3xl sm:text-4xl tracking-tight leading-tight">
            Common questions answered.
          </h2>
        </div>

        <div className="space-y-4">
          {[
            {
              q: 'Why focus on checkout instead of product discovery or search?',
              a: 'The highest cart abandonment drop-off occurs between the bag and final payment. Fixing the checkout creates immediate measurable conversion lift without altering the entire browsing experience.'
            },
            {
              q: 'Did you test this with real shoppers?',
              a: 'Yes, field interviews outside an H&M store in Delhi plus survey responses from 40+ active mobile shoppers directly drove the 4 core promises and inline validation logic.'
            },
            {
              q: 'How does guest checkout impact member registration?',
              a: 'Allowing guest checkout captures the purchase first. Post-purchase screens offer a 1-tap "Save details with Google/Apple" option, yielding higher long-term signup rates than forced gates.'
            }
          ].map((faq, idx) => (
            <details
              key={idx}
              className="p-5 rounded-2xl border-[2.5px] border-[#111111] bg-white dark:bg-[#1e1e1c] shadow-[4px_4px_0_#111111] group cursor-pointer"
            >
              <summary className="font-['Archivo',sans-serif] font-black text-lg list-none flex justify-between items-center">
                <span>{faq.q}</span>
                <span className="text-xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-sm text-[#4a4744] dark:text-[#bdb8b1] leading-relaxed">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 12. BOTTOM NAVIGATION / OTHER PROJECTS                   */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-16 pt-6">
        <button
          onClick={() => {
            if (onBack) onBack();
            else {
              window.history.pushState(null, '', '/');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }
          }}
          className={`inline-flex items-center gap-2 text-sm font-bold tracking-wider uppercase transition-colors mb-8 cursor-pointer ${
            isLight ? 'text-[#111111] hover:text-[#4F46E5]' : 'text-[#FFFFFF] hover:text-[#818CF8]'
          }`}
        >
          <span>+ VIEW OTHER PROJECTS</span>
          <ArrowUpRight size={16} />
        </button>

        <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t ${isLight ? 'border-neutral-200' : 'border-[#2E2C28]'}`}>
          <div
            onClick={() => {
              window.history.pushState(null, '', '/work/bounty');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
            className="cursor-pointer group text-left"
          >
            <span className={`text-xs font-mono uppercase tracking-wider block mb-1 ${isLight ? 'text-[#71717A]' : 'text-[#A1A1AA]'}`}>
              ← PREVIOUS PROJECT / BRANDING & IDENTITY · 2025
            </span>
            <h4 className={`text-lg font-bold transition-colors ${
              isLight ? 'text-[#111111] group-hover:text-[#4F46E5]' : 'text-[#FFFFFF] group-hover:text-[#818CF8]'
            }`}>
              PAN DELICIOUS: ARTISANAL CAFE IDENTITY
            </h4>
          </div>

          <div
            onClick={() => {
              window.history.pushState(null, '', '/work/rishiverse');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
            className="cursor-pointer group md:text-right"
          >
            <span className={`text-xs font-mono uppercase tracking-wider block mb-1 ${isLight ? 'text-[#71717A]' : 'text-[#A1A1AA]'}`}>
              NEXT PROJECT / PRODUCT DESIGN & LMS · 2025
            </span>
            <h4 className={`text-lg font-bold transition-colors ${
              isLight ? 'text-[#111111] group-hover:text-[#4F46E5]' : 'text-[#FFFFFF] group-hover:text-[#818CF8]'
            }`}>
              RISHIVERSE: ERP & BIDDING LMS REDESIGN →
            </h4>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 13. FOOTER matching other case studies 1:1                */}
      {/* ======================================================== */}
      <footer className={`w-full py-12 transition-colors border-t ${isLight ? 'border-neutral-200' : 'border-[#2E2C28]'}`}>
        <div className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 md:grid-cols-3 items-center gap-6 sm:gap-8">
          {/* Left: Copyright in purple/indigo */}
          <div className="text-xs font-mono font-medium tracking-[0.08em] text-[#4F46E5] dark:text-[#818CF8] uppercase text-center md:text-left justify-self-center md:justify-self-start">
            MANISH • ALL RIGHTS RESERVED 2026
          </div>

          {/* Center: Character Avatar SVG with eye tracking */}
          <div className="justify-self-center flex items-center justify-center">
            <div className="relative group select-none flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110 active:scale-95">
              <CharacterAvatar
                isLight={isLight}
                hideStatus={true}
                className="w-16 h-20 sm:w-20 sm:h-24"
              />
            </div>
          </div>

          {/* Right: Social Links */}
          <div className={`justify-self-center md:justify-self-end flex items-center gap-6 sm:gap-8 text-xs font-medium tracking-wider uppercase ${isLight ? 'text-[#111111]' : 'text-[#FFFFFF]'}`}>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#4F46E5] dark:hover:text-[#818CF8] transition-colors"
            >
              X
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#4F46E5] dark:hover:text-[#818CF8] transition-colors"
            >
              LINKEDIN
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#4F46E5] dark:hover:text-[#818CF8] transition-colors"
            >
              INSTAGRAM
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Scroll to Top Button matching other case studies */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          className={`fixed bottom-8 right-8 w-11 h-11 rounded-full shadow-lg border flex items-center justify-center transition-all z-40 cursor-pointer text-base hover:scale-105 active:scale-95 ${
            isLight
              ? 'bg-white border-neutral-100 text-[#4F46E5] hover:bg-neutral-50 shadow-[0_4px_20px_rgba(79,70,229,0.12)]'
              : 'bg-[#18181B] border-[#27272A] text-[#818CF8] hover:bg-[#202024] shadow-[0_4px_20px_rgba(0,0,0,0.5)]'
          }`}
          aria-label="Scroll to top"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M5 12l7-7 7 7"/>
          </svg>
        </button>
      )}

      {/* ======================================================== */}
      {/* FULLSCREEN LIGHTBOX MODAL FOR PROCESS IMAGES            */}
      {/* ======================================================== */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-black/95 backdrop-blur-xl p-3 sm:p-6 animate-fade-in select-none"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Header Bar */}
          <div
            className="flex items-center justify-between gap-4 max-w-6xl mx-auto w-full z-10 py-2 border-b border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-black bg-[#D5010F] text-white shadow-md">
                {lightboxIndex + 1} / {processVisuals.length}
              </span>
              <h4 className="text-white font-['Archivo',sans-serif] font-black text-sm sm:text-lg tracking-wide truncate">
                {processVisuals[lightboxIndex].label}
              </h4>
            </div>

            <button
              onClick={() => setLightboxIndex(null)}
              aria-label="Close modal"
              className="p-2.5 rounded-full bg-white/10 hover:bg-[#D5010F] text-white transition-all cursor-pointer border border-white/20 hover:scale-105"
            >
              <X size={20} />
            </button>
          </div>

          {/* Center Image Container with Prev/Next Buttons */}
          <div
            className="relative flex-1 flex items-center justify-center w-full max-w-7xl mx-auto my-3 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Prev Button */}
            <button
              onClick={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : processVisuals.length - 1))}
              aria-label="Previous image"
              className="absolute left-2 sm:left-4 z-20 p-3 sm:p-3.5 rounded-full bg-black/75 hover:bg-[#D5010F] text-white border border-white/25 transition-all cursor-pointer shadow-2xl backdrop-blur-md hover:scale-110"
            >
              <ChevronLeft size={26} />
            </button>

            {/* High-Res Image (Uncropped, Crystal Clear) */}
            <div className="max-w-full max-h-[76vh] flex items-center justify-center p-2 overflow-auto">
              <img
                src={`/images/${processVisuals[lightboxIndex].img}`}
                alt={processVisuals[lightboxIndex].label}
                className="max-h-[74vh] max-w-[88vw] object-contain rounded-2xl border-2 border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-all duration-300"
              />
            </div>

            {/* Next Button */}
            <button
              onClick={() => setLightboxIndex((prev) => (prev < processVisuals.length - 1 ? prev + 1 : 0))}
              aria-label="Next image"
              className="absolute right-2 sm:right-4 z-20 p-3 sm:p-3.5 rounded-full bg-black/75 hover:bg-[#D5010F] text-white border border-white/25 transition-all cursor-pointer shadow-2xl backdrop-blur-md hover:scale-110"
            >
              <ChevronRight size={26} />
            </button>
          </div>

          {/* Footer Bar */}
          <div
            className="max-w-4xl mx-auto w-full z-10 py-2 text-center border-t border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-neutral-200 text-xs sm:text-sm font-semibold mb-1">
              {processVisuals[lightboxIndex].desc}
            </p>
            <span className="text-[11px] font-mono text-neutral-400">
              Press <b>Esc</b> to close · Use <b>← / →</b> arrow keys to navigate
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
