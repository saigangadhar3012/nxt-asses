import React, { useState } from 'react'

const fallbackSvgMap = {
  'website logo': (
    <svg width="180" height="40" viewBox="0 0 180 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="36" height="36" rx="8" fill="#0EA5E9"/>
      <path d="M10 26V10L20 20L10 26Z" fill="white"/>
      <path d="M26 10V26L16 16L26 10Z" fill="#38BDF8"/>
      <text x="46" y="24" fontFamily="Roboto, sans-serif" fontWeight="700" fontSize="20" fill="#0EA5E9">Nxt</text>
      <text x="82" y="24" fontFamily="Roboto, sans-serif" fontWeight="700" fontSize="20" fill="#0F172A">Assess</text>
    </svg>
  ),
  'login website logo': (
    <svg width="200" height="48" viewBox="0 0 200 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="42" height="42" rx="10" fill="#0EA5E9"/>
      <path d="M12 30V12L24 24L12 30Z" fill="white"/>
      <path d="M30 12V30L18 18L30 12Z" fill="#38BDF8"/>
      <text x="52" y="28" fontFamily="Roboto, sans-serif" fontWeight="800" fontSize="24" fill="#0EA5E9">Nxt</text>
      <text x="96" y="28" fontFamily="Roboto, sans-serif" fontWeight="800" fontSize="24" fill="#0F172A">Assess</text>
    </svg>
  ),
  'assessment': (
    <svg width="360" height="280" viewBox="0 0 360 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="280" rx="16" fill="#E0F2FE"/>
      <rect x="40" y="40" width="280" height="200" rx="12" fill="white" stroke="#0EA5E9" strokeWidth="4"/>
      <rect x="70" y="70" width="140" height="16" rx="4" fill="#0EA5E9"/>
      <rect x="70" y="105" width="220" height="10" rx="3" fill="#94A3B8"/>
      <rect x="70" y="125" width="180" height="10" rx="3" fill="#94A3B8"/>
      <circle cx="85" cy="165" r="10" fill="#0EA5E9"/>
      <rect x="105" y="160" width="120" height="10" rx="3" fill="#334155"/>
      <circle cx="85" cy="195" r="10" fill="#CBD5E1"/>
      <rect x="105" y="190" width="150" height="10" rx="3" fill="#94A3B8"/>
    </svg>
  ),
  'failure view': (
    <svg width="320" height="240" viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="240" rx="16" fill="#FEF2F2"/>
      <circle cx="160" cy="100" r="44" fill="#EF4444" opacity="0.15"/>
      <circle cx="160" cy="100" r="32" fill="#EF4444"/>
      <path d="M148 88L172 112M172 88L148 112" stroke="white" strokeWidth="5" strokeLinecap="round"/>
      <rect x="80" y="165" width="160" height="12" rx="4" fill="#FCA5A5"/>
      <rect x="110" y="188" width="100" height="10" rx="3" fill="#FECACA"/>
    </svg>
  ),
  'submit': (
    <svg width="320" height="240" viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="240" rx="16" fill="#F0FDF4"/>
      <circle cx="160" cy="100" r="48" fill="#22C55E" opacity="0.15"/>
      <circle cx="160" cy="100" r="36" fill="#22C55E"/>
      <path d="M144 100L156 112L178 88" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="80" y="165" width="160" height="14" rx="4" fill="#86EFAC"/>
      <rect x="110" y="190" width="100" height="10" rx="3" fill="#BBF7D0"/>
    </svg>
  ),
  'time up': (
    <svg width="320" height="240" viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="240" rx="16" fill="#FFF7ED"/>
      <circle cx="160" cy="105" r="40" stroke="#F97316" strokeWidth="6" fill="white"/>
      <path d="M160 80V105L178 115" stroke="#F97316" strokeWidth="5" strokeLinecap="round"/>
      <path d="M135 62L125 50M185 62L195 50" stroke="#F97316" strokeWidth="5" strokeLinecap="round"/>
      <rect x="80" y="165" width="160" height="14" rx="4" fill="#FDBA74"/>
      <rect x="100" y="190" width="120" height="10" rx="3" fill="#FED7AA"/>
    </svg>
  ),
  'not found': (
    <svg width="320" height="240" viewBox="0 0 320 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="240" rx="16" fill="#F8FAFC"/>
      <text x="160" y="110" fontFamily="Roboto, sans-serif" fontWeight="900" fontSize="72" fill="#CBD5E1" textAnchor="middle">404</text>
      <rect x="90" y="145" width="140" height="12" rx="4" fill="#94A3B8"/>
      <rect x="110" y="168" width="100" height="10" rx="3" fill="#CBD5E1"/>
    </svg>
  )
}

const ImageWithFallback = ({ src, alt, className }) => {
  const [hasError, setHasError] = useState(false)

  if (hasError && fallbackSvgMap[alt]) {
    return (
      <div className={`fallback-svg-wrapper ${className || ''}`} aria-label={alt} role="img">
        {fallbackSvgMap[alt]}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
    />
  )
}

export default ImageWithFallback
