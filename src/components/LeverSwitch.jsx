import React from 'react';
import { motion } from 'framer-motion';
import { soundEngine } from '../utils/audioSystem';

export default function LeverSwitch({ isLight, onToggle }) {
  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    soundEngine.playSwitch(!isLight);
    onToggle();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick(e);
    }
  };

  return (
    <button
      id="nav-vintage-toggle-btn"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      type="button"
      role="switch"
      aria-checked={isLight}
      className="group relative flex items-center justify-center p-0.5 outline-none focus:outline-none focus-visible:outline-none ring-0 focus:ring-0 focus-visible:ring-0 rounded-full select-none cursor-pointer transition-transform duration-150 active:scale-[0.97]"
      aria-label={`Vintage toggle switch: currently in ${isLight ? 'light' : 'dark'} mode. Click to toggle to ${isLight ? 'dark' : 'light'} mode.`}
      title={isLight ? 'Flip switch to Night Mode' : 'Flip switch to Day Mode'}
    >
      <svg
        viewBox="0 0 68 28"
        className="w-[62px] h-[25px] sm:w-[66px] sm:h-[27px] overflow-visible drop-shadow-md"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Plate Gradients */}
          <linearGradient id="vintagePlateDark" x1="0" y1="0" x2="68" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#32302C" />
            <stop offset="35%" stopColor="#22211E" />
            <stop offset="70%" stopColor="#1C1B19" />
            <stop offset="100%" stopColor="#151413" />
          </linearGradient>
          <linearGradient id="vintagePlateLight" x1="0" y1="0" x2="68" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EDE9DE" />
            <stop offset="30%" stopColor="#DDD9CD" />
            <stop offset="70%" stopColor="#D2CEBF" />
            <stop offset="100%" stopColor="#C4BFAF" />
          </linearGradient>

          {/* Rim Highlights */}
          <linearGradient id="rimHighlightDark" x1="0" y1="0" x2="0" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#57544C" />
            <stop offset="50%" stopColor="#2E2C28" />
            <stop offset="100%" stopColor="#0E0D0C" />
          </linearGradient>
          <linearGradient id="rimHighlightLight" x1="0" y1="0" x2="0" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#DDD9CE" />
            <stop offset="100%" stopColor="#9C9789" />
          </linearGradient>

          {/* Recessed Cavity Shadow */}
          <linearGradient id="cavityShadow" x1="0" y1="0" x2="0" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#080807" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#131211" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#21201D" stopOpacity="0.6" />
          </linearGradient>

          {/* Lever Baton Gradients */}
          <linearGradient id="leverBatonDark" x1="0" y1="0" x2="14" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5F4F0" />
            <stop offset="25%" stopColor="#D5D2C8" />
            <stop offset="55%" stopColor="#8C887E" />
            <stop offset="85%" stopColor="#57544C" />
            <stop offset="100%" stopColor="#3A3833" />
          </linearGradient>
          <linearGradient id="leverBatonLight" x1="0" y1="0" x2="14" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF9E6" />
            <stop offset="30%" stopColor="#F5D77F" />
            <stop offset="70%" stopColor="#D4A738" />
            <stop offset="100%" stopColor="#99701E" />
          </linearGradient>

          {/* Pilot Bulb Gradients */}
          <radialGradient id="pilotBulbOn" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="25%" stopColor="#FEF3C7" stopOpacity="1" />
            <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.95" />
            <stop offset="90%" stopColor="#D97706" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#92400E" stopOpacity="0.8" />
          </radialGradient>
          <radialGradient id="pilotBulbOff" cx="40%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#78350F" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#451A03" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#1A0B02" stopOpacity="0.9" />
          </radialGradient>

          {/* Pilot Glow */}
          <filter id="pilotGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Faceplate */}
        <rect
          x="1"
          y="1"
          width="66"
          height="26"
          rx="13"
          fill={isLight ? 'url(#vintagePlateLight)' : 'url(#vintagePlateDark)'}
          stroke={isLight ? 'url(#rimHighlightLight)' : 'url(#rimHighlightDark)'}
          strokeWidth="1.2"
        />

        {/* Inner Plate Bevel Ring */}
        <rect
          x="2.6"
          y="2.6"
          width="62.8"
          height="22.8"
          rx="11.4"
          fill="none"
          stroke={isLight ? '#BFBAAB' : '#2A2825'}
          strokeWidth="0.6"
          strokeDasharray="100"
          opacity="0.8"
        />

        {/* Left Screw (at x: 7.5, completely clear of the collar at x: 24) */}
        <g transform="translate(7.5, 14)">
          <circle cx="0" cy="0" r="1.9" fill={isLight ? '#BDB8A8' : '#2C2A26'} stroke={isLight ? '#8A8576' : '#141413'} strokeWidth="0.4" />
          <line x1="-1.3" y1="-0.7" x2="1.3" y2="0.7" stroke={isLight ? '#666255' : '#0D0D0C'} strokeWidth="0.5" strokeLinecap="round" />
        </g>

        {/* Right Screw (at x: 60.5, completely clear of the collar at x: 44) */}
        <g transform="translate(60.5, 14)">
          <circle cx="0" cy="0" r="1.9" fill={isLight ? '#BDB8A8' : '#2C2A26'} stroke={isLight ? '#8A8576' : '#141413'} strokeWidth="0.4" />
          <line x1="-1.2" y1="0.9" x2="1.2" y2="-0.9" stroke={isLight ? '#666255' : '#0D0D0C'} strokeWidth="0.5" strokeLinecap="round" />
        </g>

        {/* Recessed Slot Cavity (x: 13.5 to 54.5) */}
        <g transform="translate(13.5, 7)">
          <rect x="0" y="0" width="41" height="14" rx="7" fill={isLight ? '#CDC8BB' : '#151413'} stroke={isLight ? '#AFA99A' : '#33312C'} strokeWidth="0.8" />
          <rect x="1" y="1" width="39" height="12" rx="6" fill="url(#cavityShadow)" />
        </g>

        {/* Pilot Indicator Light */}
        <g transform="translate(34, 4)">
          <circle cx="0" cy="0" r="2.2" fill={isLight ? '#B45309' : '#3D3B36'} stroke={isLight ? '#D97706' : '#262522'} strokeWidth="0.4" />
          <circle
            cx="0"
            cy="0"
            r="1.6"
            fill={isLight ? 'url(#pilotBulbOn)' : 'url(#pilotBulbOff)'}
            filter={isLight ? 'url(#pilotGlow)' : undefined}
            className="transition-all duration-300"
          />
          <circle cx="-0.4" cy="-0.4" r="0.5" fill="#FFFFFF" opacity={isLight ? 0.9 : 0.3} />
        </g>

        {/* Animated Toggle Lever Assembly */}
        {/* initial={false} ensures it mounts immediately at x: 24 (Dark Mode) or x: 44 (Light Mode) without starting at 0 */}
        <motion.g
          initial={false}
          animate={{ x: isLight ? 44 : 24 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24, mass: 0.8 }}
        >
          {/* Lever Shadow inside track */}
          <motion.ellipse
            cx={isLight ? -2.5 : 2.5}
            cy="15.5"
            rx="4.8"
            ry="3"
            fill="#000000"
            opacity={0.45}
            animate={{
              cx: isLight ? -3 : 3,
              scaleX: isLight ? 1.15 : 0.95
            }}
            transition={{ duration: 0.2 }}
          />

          {/* Lever Collar (centered at x: 0 within the translated group) */}
          <circle
            cx="0"
            cy="14"
            r="5.5"
            fill={isLight ? '#99701E' : '#2D2B27'}
            stroke={isLight ? '#F5D77F' : '#4D4A43'}
            strokeWidth="0.7"
          />
          <circle cx="0" cy="14" r="4" fill={isLight ? '#593F0C' : '#1A1917'} />

          {/* Lever Stem (Shaft) */}
          <motion.path
            d="M -1.8 14 L -1.1 6.8 L 1.1 6.8 L 1.8 14 Z"
            fill={isLight ? 'url(#leverBatonLight)' : 'url(#leverBatonDark)'}
            stroke={isLight ? '#99701E' : '#33312C'}
            strokeWidth="0.35"
            initial={false}
            animate={{
              transform: isLight ? 'rotate(18deg)' : 'rotate(-18deg)',
              transformOrigin: '0px 14px'
            }}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
          />

          {/* Ball Tip & Specular Reflection */}
          <motion.g
            initial={false}
            animate={{
              transform: isLight ? 'rotate(18deg)' : 'rotate(-18deg)',
              transformOrigin: '0px 14px'
            }}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
          >
            <circle
              cx="0"
              cy="5.5"
              r="3.5"
              fill={isLight ? 'url(#leverBatonLight)' : 'url(#leverBatonDark)'}
              stroke={isLight ? '#FFF' : '#A3A199'}
              strokeWidth="0.45"
            />
            <ellipse
              cx="-1"
              cy="4.5"
              rx="1.1"
              ry="1.6"
              transform="rotate(-25 -1 4.5)"
              fill="#FFFFFF"
              opacity={isLight ? 0.9 : 0.75}
            />
            {/* Grip Rings on Ball Tip */}
            <line
              x1="-2"
              y1="5.5"
              x2="2"
              y2="5.5"
              stroke={isLight ? '#8A6216' : '#2E2D2A'}
              strokeWidth="0.35"
              opacity="0.7"
            />
            <line
              x1="-1.6"
              y1="6.5"
              x2="1.6"
              y2="6.5"
              stroke={isLight ? '#8A6216' : '#2E2D2A'}
              strokeWidth="0.35"
              opacity="0.7"
            />
          </motion.g>
        </motion.g>
      </svg>
    </button>
  );
}
