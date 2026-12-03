import React, { useEffect, useState } from 'react';
import LeverSwitch from './LeverSwitch';
import CharacterAvatar from './CharacterAvatar';
import {
  Palette,
  Coffee,
  UtensilsCrossed,
  ChefHat,
  Frame,
  ShoppingBag,
  Store,
  MapPin,
  Paintbrush,
  BookOpen,
  Smile,
  Layers,
  ArrowUpRight,
  ArrowLeft
} from 'lucide-react';

const ICON_ITEMS = [
  { icon: Palette, label: 'Art Gallery', sub: 'Exhibitions & Art' },
  { icon: UtensilsCrossed, label: 'Authentic Food', sub: 'Skillet Cooking' },
  { icon: Coffee, label: 'Coffee Bar', sub: 'Artisanal Roasts' },
  { icon: ChefHat, label: 'Chef Toque', sub: 'Culinary Craft' },
  { icon: Frame, label: 'Paintings', sub: 'Original Art' },
  { icon: ShoppingBag, label: 'Kraft Packaging', sub: 'Eco Takeout' },
  { icon: Store, label: 'Spatial Café', sub: 'Dining Space' },
  { icon: BookOpen, label: 'Menu System', sub: 'Clear Pricing' },
  { icon: Smile, label: 'Playful Mascot', sub: 'Chef in Motion' },
  { icon: MapPin, label: 'Dehradun', sub: 'Founding City' },
  { icon: Paintbrush, label: 'Creative Spirit', sub: 'Original Works' },
  { icon: Layers, label: 'Design System', sub: 'Harmonious Brand' }
];

export default function PanDeliciousCaseStudy({
  onBack,
  onNavigateSection,
  isLight = false,
  onToggleTheme
}) {
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Dynamic high-contrast theme classes for light & dark mode
  const headingClass = isLight ? 'text-[#111111]' : 'text-[#FFFFFF]';
  const bodyClass = isLight ? 'text-[#2A2A2A]' : 'text-[#E4E4E7]';
  const subtleClass = isLight ? 'text-[#666666]' : 'text-[#A1A1AA]';
  const monoSubheadClass = isLight ? 'text-[#777777]' : 'text-[#9CA3AF]';
  const borderClass = isLight ? 'border-neutral-200' : 'border-[#2E2C28]';
  const cardBgClass = isLight ? 'bg-white' : 'bg-[#1C1B19]';
  const softBgClass = isLight ? 'bg-[#FAFAFA]' : 'bg-[#161513]';
  const dashedBorderClass = isLight ? 'border-[#D1D5DB]' : 'border-[#383632]';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (sec) => {
    if (onNavigateSection) {
      onNavigateSection(sec);
    } else if (onBack) {
      onBack();
    }
  };

  return (
    <div
      className={`min-h-screen font-sans antialiased transition-colors duration-300 ${
        isLight
          ? 'bg-[#FFFFFF] text-[#111111] selection:bg-[#C7FF74] selection:text-[#1C5434]'
          : 'bg-[#141413] text-[#F3F2EE] selection:bg-[#789440]/30 selection:text-[#FFFFFF]'
      }`}
    >
      {/* ======================================================== */}
      {/* 1. TOP NAV matching anukriti.work with Theme Lever       */}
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
            onClick={() => handleNav('work')}
            className={`text-[11px] sm:text-sm font-medium tracking-[0.1em] sm:tracking-[0.14em] uppercase transition-colors cursor-pointer ${
              isLight ? 'text-[#111111] hover:text-[#4F46E5]' : 'text-[#EEEEEE] hover:text-[#818CF8]'
            }`}
          >
            WORK
          </button>
          <button
            onClick={() => handleNav('about')}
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
      {/* 2. BACK BUTTON (← GO BACK)                               */}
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
      {/* 3. METADATA SECTION - Exact authentic info from PDF       */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-14">
        {/* Top: CLIENT block matching anukriti.work 1:1 */}
        <div className="mb-10 max-w-2xl">
          <span className={`text-xs font-bold uppercase tracking-[0.06em] block mb-1.5 ${
            isLight ? 'text-[#111111]' : 'text-[#FFFFFF]'
          }`}>
            CLIENT
          </span>
          <h1 className={`text-base sm:text-lg font-bold tracking-tight mb-2 ${
            isLight ? 'text-[#111111]' : 'text-[#FFFFFF]'
          }`}>
            Pan Delicious
          </h1>
          <p className={`text-sm sm:text-[15px] leading-[1.65] font-normal ${
            isLight ? 'text-[#2A2A2A]' : 'text-[#D4D4D8]'
          }`}>
            Founded in 2024 in Dehradun by an artist, Pan Delicious by THE VISUAL ARTS brings together two forms of expression: authentic food and contemporary art. More than a café and restaurant, the space also serves as a gallery for the artist's paintings, turning everyday dining into an experience surrounded by original artwork that can be explored and purchased. The menu celebrates authentic taste, comforting favourites and generous variety, while the space reflects the creative spirit behind the brand. Where every plate has a story, and every wall has one to tell.
          </p>
        </div>

        {/* Bottom Grid: GOAL & MY ROLE on left, YEAR & TEAM on right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Left Column (8 cols): GOAL & MY ROLE */}
          <div className="md:col-span-8 flex flex-col gap-8 max-w-2xl">
            <div>
              <span className={`text-xs font-bold uppercase tracking-[0.06em] block mb-1.5 ${
                isLight ? 'text-[#111111]' : 'text-[#FFFFFF]'
              }`}>
                GOAL
              </span>
              <p className={`text-sm sm:text-[15px] leading-[1.65] font-normal ${
                isLight ? 'text-[#2A2A2A]' : 'text-[#D4D4D8]'
              }`}>
                Branding a product that is always evolving, something that stands for culinary authenticity and artistic expression made memorable. Bring together two worlds — authentic culinary food and contemporary visual art — into a distinctive, character-led brand identity and gallery dining experience that feels warm, personal, and unforgettable.
              </p>
            </div>

            <div>
              <span className={`text-xs font-bold uppercase tracking-[0.06em] block mb-1.5 ${
                isLight ? 'text-[#111111]' : 'text-[#FFFFFF]'
              }`}>
                MY ROLE
              </span>
              <p className={`text-sm sm:text-[15px] leading-[1.65] font-normal ${
                isLight ? 'text-[#2A2A2A]' : 'text-[#D4D4D8]'
              }`}>
                Identity design • Character design • Art direction • Packaging design • Menu architecture • Spatial 3D visualization • Branding • Guidelines • Conceptualising • Moodboarding • Collaboration
              </p>
            </div>
          </div>

          {/* Right Column (4 cols): YEAR & TEAM */}
          <div className="md:col-span-4 flex flex-col gap-8">
            <div>
              <span className={`text-xs font-bold uppercase tracking-[0.06em] block mb-1 ${
                isLight ? 'text-[#111111]' : 'text-[#FFFFFF]'
              }`}>
                YEAR
              </span>
              <span className={`text-sm sm:text-[15px] font-normal block ${
                isLight ? 'text-[#2A2A2A]' : 'text-[#D4D4D8]'
              }`}>
                2024
              </span>
            </div>

            <div>
              <span className={`text-xs font-bold uppercase tracking-[0.06em] block mb-1 ${
                isLight ? 'text-[#111111]' : 'text-[#FFFFFF]'
              }`}>
                TEAM
              </span>
              <div className={`text-sm sm:text-[15px] leading-relaxed font-normal ${
                isLight ? 'text-[#2A2A2A]' : 'text-[#D4D4D8]'
              }`}>
                <p>Myself</p>
                <p className="mt-0.5">The Visual Arts Team</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. HERO BANNER - Clean widescreen format                 */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-24">
        <div className="w-full rounded-2xl overflow-hidden shadow-sm border border-neutral-200 bg-[#0A0A0A]">
          <img
            src="/projects/pan_intro_wide.jpg"
            alt="Pan Delicious Hero Cover - A table full of possibilities"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. IMMERSION SECTION - Exact authentic copy from PDF      */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-6">
          <div className="md:col-span-4">
            <h2 className={`text-xl sm:text-2xl font-bold ${headingClass}`}>Immersion</h2>
            <span className={`text-xs font-mono uppercase tracking-wider block mt-1 ${monoSubheadClass}`}>
              Food & Art in the Same Space
            </span>
          </div>
          <div className="md:col-span-8">
            <p className={`text-[15px] leading-[1.65] mb-4 ${bodyClass}`}>
              Pan Delicious is built around a simple but distinctive idea: bringing authentic food and art into the same space. We explored the story behind the cafe, the artist who founded it, the food that defines the experience, and the gallery-like atmosphere that makes the space unique.
            </p>
            <p className={`text-[15px] leading-[1.65] ${bodyClass}`}>
              This exploration helped shape an identity that feels playful, expressive and personal — bringing together the warmth of a cafe with the creative character of an artist's space.
            </p>
          </div>
        </div>

        {/* Immersion Photo Grid from Behance */}
        <div className={`rounded-2xl overflow-hidden border shadow-xs bg-neutral-900 mt-8 ${borderClass}`}>
          <img
            src="/pan/pan_4_immersion.jpg"
            alt="Immersion - Food and Art Experience"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. STRATEGY & CHARACTER DESIGN - Real Behance text        */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8">
          <div className="md:col-span-4">
            <h2 className={`text-xl sm:text-2xl font-bold ${headingClass}`}>Strategy</h2>
            <span className={`text-xs font-mono uppercase tracking-wider block mt-1 ${monoSubheadClass}`}>
              The Chef in Motion
            </span>
          </div>
          <div className={`md:col-span-8 space-y-4 text-[15px] leading-[1.65] ${bodyClass}`}>
            <p>
              Pan Delicious needed a visual idea that could bring together its two sides: the food and the artist behind the space. Instead of relying on a plate, fork or other familiar food symbols, we built the identity around a chef in motion — a character that could own the brand and become recognisable on its own.
            </p>
            <p>
              The mascot combines the chef's hat, pan and human form into one playful silhouette. The pan represents the act of cooking and the authentic food experience, while the exaggerated character gives the brand the expressive, hand-crafted quality of an artist's space. Its tilted posture and loose illustrated lines keep the identity energetic rather than formal.
            </p>
            <p>
              Green became the core colour to give the identity a fresh, food-led character. It connects with ingredients, freshness and the natural quality of cooking, while its deeper tone gives the playful mascot a more distinctive and mature visual presence.
            </p>
            <p className={`font-medium ${headingClass}`}>
              The result is a character-led identity where the mascot becomes the face of Pan Delicious — not just a logo, but a recurring storyteller across the brand.
            </p>
          </div>
        </div>

        {/* Clear Space & Anatomy Diagram from PDF */}
        <div className={`border border-dashed rounded-2xl p-6 sm:p-10 mb-8 ${dashedBorderClass} ${softBgClass}`}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 flex justify-center">
              <img
                src="/pan/pan_5_clearspace.jpg"
                alt="Pan Delicious Mascot Clear Space and Construction"
                className="w-full max-w-lg h-auto object-contain rounded-xl"
              />
            </div>
            <div className="md:col-span-5 flex flex-col gap-6">
              <span className={`text-[11px] font-bold uppercase tracking-[0.08em] ${subtleClass}`}>
                MASCOT ANATOMY
              </span>
              <div className="space-y-4">
                <div className="border-l-2 border-[#1C5434] pl-4">
                  <h4 className={`text-sm font-bold ${headingClass}`}>Chef's Hat (Toque)</h4>
                  <p className={`text-xs leading-relaxed mt-0.5 ${subtleClass}`}>
                    Symbolizes culinary craftsmanship, recipe devotion, and authentic kitchen technique.
                  </p>
                </div>
                <div className="border-l-2 border-[#1C5434] pl-4">
                  <h4 className={`text-sm font-bold ${headingClass}`}>Copper Pan Silhouette</h4>
                  <p className={`text-xs leading-relaxed mt-0.5 ${subtleClass}`}>
                    Represents the sizzling hearth, authentic flavors at the core, and honest skillet dining.
                  </p>
                </div>
                <div className="border-l-2 border-[#1C5434] pl-4">
                  <h4 className={`text-sm font-bold ${headingClass}`}>The Human Form in Motion</h4>
                  <p className={`text-xs leading-relaxed mt-0.5 ${subtleClass}`}>
                    Tilted posture and loose hand-drawn linework bring the joyful, expressive soul of an artist's studio.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mascot Variations in Action */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className={`border border-dashed rounded-2xl p-6 flex flex-col items-center justify-between ${dashedBorderClass} ${softBgClass}`}>
            <div className={`w-full rounded-xl overflow-hidden mb-6 aspect-[4/3] flex items-center justify-center p-4 ${isLight ? 'bg-white' : 'bg-[#1C1B19]'}`}>
              <img
                src="/pan/pan_10_logovar.jpg"
                alt="Mascot character poses and expressions"
                className="max-w-full max-h-full object-contain"
              />
            </div>
            <span className={`text-xs font-bold uppercase tracking-wider ${subtleClass}`}>
              MASCOT CHARACTER POSES & GESTURES
            </span>
          </div>

          <div className={`border border-dashed rounded-2xl p-6 flex flex-col items-center justify-between ${dashedBorderClass} ${softBgClass}`}>
            <div className={`w-full rounded-xl overflow-hidden mb-6 aspect-[4/3] flex items-center justify-center p-4 ${isLight ? 'bg-white' : 'bg-[#1C1B19]'}`}>
              <img
                src="/pan/pan_7_postvisual.jpg"
                alt="Brand post visual - An Artist's Cafe"
                className="max-w-full max-h-full object-contain"
              />
            </div>
            <span className={`text-xs font-bold uppercase tracking-wider ${subtleClass}`}>
              BRAND POST VISUALS & GALLERY ESSENCE
            </span>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 7. TACTILE TOUCHPOINTS & PRINT COLLATERAL                */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8">
          <div className="md:col-span-4">
            <h2 className={`text-xl sm:text-2xl font-bold ${headingClass}`}>Touchpoints</h2>
            <span className={`text-xs font-mono uppercase tracking-wider block mt-1 ${monoSubheadClass}`}>
              Art on the walls. Flavour on the plate.
            </span>
          </div>
          <div className="md:col-span-8">
            <p className={`text-[15px] leading-[1.65] ${bodyClass}`}>
              Physical collaterals marry natural kraft textures with bold artist sketches and table-side prints. Takeaway bags and table tents celebrate the dual experience — authentic cooking to taste, and original framed artworks to admire and take home.
            </p>
          </div>
        </div>

        {/* 2 Big Mockups: Paper bag & Table Tent Mockup */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className={`rounded-2xl overflow-hidden border shadow-xs bg-[#0A0A0A] aspect-[4/3] ${borderClass}`}>
            <img
              src="/pan/pan_3_mockup.jpg"
              alt="Kraft Paper Bag Mockup - Art on the walls, flavour on the plate"
              className="w-full h-full object-cover"
            />
          </div>
          <div className={`rounded-2xl overflow-hidden border shadow-xs bg-[#0A0A0A] aspect-[4/3] ${borderClass}`}>
            <img
              src="/pan/pan_9_mockup.jpg"
              alt="Table Tent and Framed Art Prints Mockup"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 8. MENU ARCHITECTURE & AUTHENTIC SOUP RECIPES             */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8">
          <div className="md:col-span-4">
            <h2 className={`text-xl sm:text-2xl font-bold ${headingClass}`}>Menu Design</h2>
            <span className={`text-xs font-mono uppercase tracking-wider block mt-1 ${monoSubheadClass}`}>
              Curated Soups & Artisanal Plates
            </span>
          </div>
          <div className="md:col-span-8">
            <p className={`text-[15px] leading-[1.65] ${bodyClass}`}>
              The menu layout pairs high-contrast culinary photography with clean typography and transparent recipe notes, reinforcing the kitchen's commitment to honest cooking, fresh vegetable stock, and slow craftsmanship.
            </p>
          </div>
        </div>

        {/* Side-by-side Menu Sheet & Menu in Hand Mockup */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <div className={`rounded-2xl overflow-hidden border shadow-xs aspect-[4/3] flex items-center justify-center p-3 ${borderClass} ${isLight ? 'bg-white' : 'bg-[#181715]'}`}>
            <img
              src="/pan/pan_11_menu.jpg"
              alt="Authentic Soup Menu Design Sheet"
              className="w-full h-full object-contain"
            />
          </div>
          <div className={`rounded-2xl overflow-hidden border shadow-xs bg-black aspect-[4/3] ${borderClass}`}>
            <img
              src="/pan/pan_13_menumockup.jpg"
              alt="Physical Printed Menu Mockup in Hand"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Real Soup Lineup from User's Menu */}
        <div className={`border border-dashed rounded-2xl p-8 ${dashedBorderClass} ${softBgClass}`}>
          <span className={`text-[11px] font-bold uppercase tracking-[0.08em] block mb-6 ${subtleClass}`}>
            SIGNATURE SOUP LINEUP & PRICING
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'Lemon Coriander Soup',
                price: '₹130',
                desc: 'A light and refreshing soup with a zesty lemon kick and fresh coriander.'
              },
              {
                name: 'Sweet Corn Soup',
                price: '₹130',
                desc: 'A warm and creamy soup made with tender sweet corn and mild spices.'
              },
              {
                name: 'Hot & Sour Soup',
                price: '₹140',
                desc: 'A spicy and tangy soup with a perfect balance of heat and zest.'
              },
              {
                name: 'Tomato Soup',
                price: '₹140',
                desc: 'A classic blend of ripe tomatoes, finished with a hint of cream.'
              },
              {
                name: 'Manchow Soup',
                price: '₹140',
                desc: 'A bold and flavourful soup with crunchy veggies and hint of spice.'
              },
              {
                name: 'Creamy Mushroom Soup',
                price: '₹150',
                desc: 'A rich and velvety soup made with fresh mushrooms and hint of herbs.'
              }
            ].map((soup, idx) => (
              <div
                key={idx}
                className={`rounded-xl p-5 border shadow-2xs flex flex-col justify-between ${cardBgClass} ${borderClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <h4 className={`text-sm font-bold ${headingClass}`}>{soup.name}</h4>
                    <span className={`text-sm font-mono font-semibold ${isLight ? 'text-[#1C5434]' : 'text-[#86EFAC]'}`}>
                      {soup.price}
                    </span>
                  </div>
                  <p className={`text-xs leading-relaxed ${subtleClass}`}>{soup.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 9. DRINKS & ATMOSPHERE - 3x4 photo collage grid           */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8">
          <div className="md:col-span-4">
            <h2 className={`text-xl sm:text-2xl font-bold ${headingClass}`}>Beverage Visuals</h2>
            <span className={`text-xs font-mono uppercase tracking-wider block mt-1 ${monoSubheadClass}`}>
              "You'll Get It Once You're Here"
            </span>
          </div>
          <div className="md:col-span-8">
            <p className={`text-[15px] leading-[1.65] ${bodyClass}`}>
              Slow-dripped iced coffees, effervescent botanical tonics, and aromatic espresso roasts captured through an evocative monochromatic lens — emphasizing texture, bubble dynamics, and glass refraction.
            </p>
          </div>
        </div>

        <div className={`rounded-2xl overflow-hidden border shadow-xs bg-[#0A0A0A] ${borderClass}`}>
          <img
            src="/pan/pan_12_drinks.jpg"
            alt="Beverage Visuals - You'll Get It Once You're Here"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* ======================================================== */}
      {/* 10. COLOUR STRATEGY & PALETTE - Exact PDF values          */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8">
          <div className="md:col-span-4">
            <h2 className={`text-xl sm:text-2xl font-bold ${headingClass}`}>Colour Strategy</h2>
            <span className={`text-xs font-mono uppercase tracking-wider block mt-1 ${monoSubheadClass}`}>
              Authentic Palette from Guidelines
            </span>
          </div>
          <div className={`md:col-span-8 space-y-3 text-[15px] leading-[1.65] ${bodyClass}`}>
            <p>
              <strong className={headingClass}>Primary (Deep Greens):</strong> The core palette represents freshness, nature and authenticity, creating the main visual character of Pan Delicious.
            </p>
            <p>
              <strong className={headingClass}>Secondary (Moss & Neutrals):</strong> These earthy tones bring warmth, depth and an artistic, handcrafted feel to the brand.
            </p>
            <p>
              <strong className={headingClass}>Tertiary (Natural Red):</strong> Used as a restrained accent, adding appetite, energy and visual contrast without overpowering the natural palette.
            </p>
          </div>
        </div>

        {/* Real Swatches from PDF */}
        <div className={`border border-dashed rounded-2xl p-6 sm:p-10 ${dashedBorderClass} ${softBgClass}`}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {/* Dark Emerald */}
            <div className="bg-[#1C5434] rounded-xl p-5 text-white flex flex-col justify-between min-h-[170px] shadow-xs">
              <div>
                <span className="text-[10px] font-mono tracking-wider opacity-75 uppercase block">PRIMARY</span>
                <h4 className="text-sm font-bold mt-1">Dark Emerald</h4>
              </div>
              <div>
                <span className="text-xs font-mono block">#1C5434</span>
                <span className="text-[10px] opacity-75 font-mono">R28 G84 B52</span>
              </div>
            </div>

            {/* Moss */}
            <div className="bg-[#99A57D] rounded-xl p-5 text-[#111111] flex flex-col justify-between min-h-[170px] shadow-xs">
              <div>
                <span className="text-[10px] font-mono tracking-wider opacity-75 uppercase block">SECONDARY</span>
                <h4 className="text-sm font-bold mt-1">Moss</h4>
              </div>
              <div>
                <span className="text-xs font-mono block">#99A57D</span>
                <span className="text-[10px] opacity-75 font-mono">R153 G165 B125</span>
              </div>
            </div>

            {/* Natural Red */}
            <div className="bg-[#9A1C1F] rounded-xl p-5 text-white flex flex-col justify-between min-h-[170px] shadow-xs">
              <div>
                <span className="text-[10px] font-mono tracking-wider opacity-75 uppercase block">TERTIARY</span>
                <h4 className="text-sm font-bold mt-1">Natural Red</h4>
              </div>
              <div>
                <span className="text-xs font-mono block">#9A1C1F</span>
                <span className="text-[10px] opacity-75 font-mono">R154 G28 B31</span>
              </div>
            </div>

            {/* Smoky Black */}
            <div className="bg-[#282723] rounded-xl p-5 text-white flex flex-col justify-between min-h-[170px] shadow-xs border border-white/10">
              <div>
                <span className="text-[10px] font-mono tracking-wider opacity-75 uppercase block">NEUTRAL</span>
                <h4 className="text-sm font-bold mt-1">Smoky Black</h4>
              </div>
              <div>
                <span className="text-xs font-mono block">#282723</span>
                <span className="text-[10px] opacity-75 font-mono">R40 G39 B35</span>
              </div>
            </div>

            {/* Night */}
            <div className="bg-[#171614] rounded-xl p-5 text-white flex flex-col justify-between min-h-[170px] shadow-xs border border-white/10">
              <div>
                <span className="text-[10px] font-mono tracking-wider opacity-75 uppercase block">DEEP BASE</span>
                <h4 className="text-sm font-bold mt-1">Night</h4>
              </div>
              <div>
                <span className="text-xs font-mono block">#171614</span>
                <span className="text-[10px] opacity-75 font-mono">R23 G22 B20</span>
              </div>
            </div>

            {/* Efrie Light */}
            <div className="bg-[#F7F4EB] rounded-xl p-5 text-[#111111] border border-neutral-300 flex flex-col justify-between min-h-[170px] shadow-xs">
              <div>
                <span className="text-[10px] font-mono tracking-wider opacity-75 uppercase block">CANVAS</span>
                <h4 className="text-sm font-bold mt-1">Efrie Light</h4>
              </div>
              <div>
                <span className="text-xs font-mono block">#F7F4EB</span>
                <span className="text-[10px] opacity-75 font-mono">Warm Cream</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 11. TYPOGRAPHY SYSTEM - Exact text from PDF               */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8">
          <div className="md:col-span-4">
            <h2 className={`text-xl sm:text-2xl font-bold ${headingClass}`}>Typography</h2>
            <span className={`text-xs font-mono uppercase tracking-wider block mt-1 ${monoSubheadClass}`}>
              DM Sans & Lilita One
            </span>
          </div>
          <div className={`md:col-span-8 space-y-3 text-[15px] leading-[1.65] ${bodyClass}`}>
            <p>
              <strong className={headingClass}>Primary — DM Sans:</strong> DM Sans is used as the main typeface because its clean, contemporary and highly readable character gives Pan Delicious a strong modern foundation. Its versatility works across menus, body copy, information, signage and digital applications, keeping the identity consistent without competing with the food or artwork.
            </p>
            <p>
              <strong className={headingClass}>Secondary — Lilita One:</strong> Lilita One adds the playful, expressive personality of the brand. Its rounded, bold forms connect with the mascot and food-led character of Pan Delicious, making it ideal for headlines, highlights and key brand moments.
            </p>
          </div>
        </div>

        {/* Typography Specimen Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* DM Sans Specimen */}
          <div className={`rounded-2xl border p-8 sm:p-10 flex flex-col justify-between min-h-[340px] ${isLight ? 'bg-[#F7F6F2] border-neutral-200 text-[#111111]' : 'bg-[#1C1B19] border-[#2E2C28] text-[#F3F2EE]'}`}>
            <div className="flex items-start justify-between">
              <div>
                <span className={`text-[11px] font-mono uppercase tracking-wider block ${subtleClass}`}>
                  PRIMARY TYPEFACE
                </span>
                <h3 className={`text-3xl font-bold tracking-tight mt-1 ${headingClass}`}>DM Sans</h3>
              </div>
              <span className={`text-6xl font-bold ${isLight ? 'text-[#1C5434]' : 'text-[#86EFAC]'}`}>Aa</span>
            </div>
            <div className={`pt-6 border-t ${borderClass}`}>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className={`font-bold text-sm block ${headingClass}`}>/ Bold</span>
                  <span className={`font-mono text-[11px] ${subtleClass}`}>Headings & Categories</span>
                </div>
                <div>
                  <span className={`font-semibold text-sm block ${headingClass}`}>/ SemiBold</span>
                  <span className={`font-mono text-[11px] ${subtleClass}`}>Menu Item Titles</span>
                </div>
                <div>
                  <span className={`font-medium text-sm block ${headingClass}`}>/ Medium</span>
                  <span className={`font-mono text-[11px] ${subtleClass}`}>Prices & Labels</span>
                </div>
                <div>
                  <span className={`font-normal text-sm block ${headingClass}`}>/ Regular</span>
                  <span className={`font-mono text-[11px] ${subtleClass}`}>Editorial Descriptions</span>
                </div>
              </div>
            </div>
          </div>

          {/* Lilita One Specimen */}
          <div className="rounded-2xl bg-[#1C5434] p-8 sm:p-10 text-white flex flex-col justify-between min-h-[340px]">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#C7FF74] block">
                  SECONDARY DISPLAY TYPEFACE
                </span>
                <h3 className="text-3xl font-['Lilita_One'] tracking-wide text-[#F7F4EB] mt-1">
                  Lilita One
                </h3>
              </div>
              <span className="text-6xl font-['Lilita_One'] text-[#C7FF74]">Aa</span>
            </div>
            <div className="pt-6 border-t border-white/20">
              <p className="font-['Lilita_One'] text-xl text-[#F7F4EB] tracking-wide mb-2">
                Pan Delicious — An Artist's Café
              </p>
              <p className="text-xs text-white/70 font-sans leading-relaxed">
                Rounded bold forms connecting with the mascot and playful kitchen hearth. Ideal for hero titles, packaging callouts, and key brand moments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 12. MATERIAL DESIGN 3 LINE-ART ICONS SYSTEM              */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8">
          <div className="md:col-span-4">
            <h2 className={`text-xl sm:text-2xl font-bold ${headingClass}`}>Iconography System</h2>
            <span className={`text-xs font-mono uppercase tracking-wider block mt-1 ${monoSubheadClass}`}>
              Material Design 3 Outlined Style (1.5px Stroke)
            </span>
          </div>
          <div className="md:col-span-8">
            <p className={`text-[15px] leading-[1.65] ${bodyClass}`}>
              Adhering to Material Design 3 outlined guidelines: 1.5px consistent vector stroke weights, geometric clarity, and zero decorative noise. Designed to scale seamlessly across physical menu touchpoints, spatial wayfinding, and digital ordering.
            </p>
          </div>
        </div>

        {/* Clean Line Art Grid */}
        <div className={`border border-dashed rounded-2xl p-8 sm:p-12 ${dashedBorderClass} ${softBgClass}`}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {ICON_ITEMS.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className={`rounded-xl p-5 border shadow-2xs flex flex-col items-center text-center ${cardBgClass} ${borderClass}`}
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 ${isLight ? 'bg-neutral-50 text-[#1C5434]' : 'bg-[#262420] text-[#86EFAC]'}`}>
                    <IconComp size={22} strokeWidth={1.5} />
                  </div>
                  <h4 className={`text-xs font-bold ${headingClass}`}>{item.label}</h4>
                  <span className={`text-[10px] font-mono mt-0.5 ${monoSubheadClass}`}>{item.sub}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 13. SPATIAL ARCHITECTURE & INTERIOR - Exact 3D Render    */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8">
          <div className="md:col-span-4">
            <h2 className={`text-xl sm:text-2xl font-bold ${headingClass}`}>Spatial Architecture</h2>
            <span className={`text-xs font-mono uppercase tracking-wider block mt-1 ${monoSubheadClass}`}>
              Atmospheric Gallery Café Dining
            </span>
          </div>
          <div className="md:col-span-8">
            <p className={`text-[15px] leading-[1.65] ${bodyClass}`}>
              The 3D cafe interior brings the philosophy to life: warm ambient gallery lighting, raw concrete and warm timber finishes, exposed track spotlights, and walls curated as an active exhibition space where diners eat alongside original artwork.
            </p>
          </div>
        </div>

        <div className={`rounded-2xl overflow-hidden border shadow-xs bg-[#0A0A0A] ${borderClass}`}>
          <img
            src="/pan/pan_17_cafemockup.jpg"
            alt="Pan Delicious 3D Cafe Mockup and Interior Gallery Architecture"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* ======================================================== */}
      {/* 14. BOTTOM NAVIGATION                                    */}
      {/* ======================================================== */}
      <section className="w-full max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12 pb-20">
        <button
          onClick={onBack}
          className={`inline-flex items-center gap-2 text-sm font-bold tracking-wider uppercase transition-colors mb-8 cursor-pointer ${
            isLight ? 'text-[#111111] hover:text-[#4F46E5]' : 'text-[#FFFFFF] hover:text-[#818CF8]'
          }`}
        >
          <span>+ VIEW OTHER PROJECTS</span>
          <ArrowUpRight size={16} />
        </button>

        <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t ${borderClass}`}>
          <div
            onClick={() => {
              window.history.pushState(null, '', '/work/rishiverse');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
            className="cursor-pointer group"
          >
            <span className={`text-xs font-mono uppercase tracking-wider block mb-1 ${monoSubheadClass}`}>
              NEXT PROJECT / PRODUCT DESIGN · 2025
            </span>
            <h4 className={`text-lg font-bold transition-colors ${
              isLight ? 'text-[#111111] group-hover:text-[#B20E38]' : 'text-[#FFFFFF] group-hover:text-[#B20E38]'
            }`}>
              RISHIVERSE / ERP & ANANDAM BIDDING LMS →
            </h4>
          </div>

          <div
            onClick={() => {
              window.history.pushState(null, '', '/work/hm');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
            className="cursor-pointer group md:text-right"
          >
            <span className={`text-xs font-mono uppercase tracking-wider block mb-1 ${monoSubheadClass}`}>
              NEXT PROJECT / E-COMMERCE UX · 2026
            </span>
            <h4 className={`text-lg font-bold transition-colors ${
              isLight ? 'text-[#111111] group-hover:text-[#4F46E5]' : 'text-[#FFFFFF] group-hover:text-[#818CF8]'
            }`}>
              H&M: MOBILE CHECKOUT REDESIGN →
            </h4>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 15. FOOTER matching anukriti.work 1:1                     */}
      {/* ======================================================== */}
      <footer className={`w-full py-12 transition-colors ${borderClass}`}>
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

      {/* Floating Scroll to Top Button matching Reference */}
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
    </div>
  );
}
