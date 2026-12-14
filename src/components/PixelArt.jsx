import React from 'react';

/**
 * Kumpulan ikon & ilustrasi SVG bergaya pixel crispEdges.
 */

export function PixelBrandHeart({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="2" y="3" width="4" height="3" fill="#BE185D" />
      <rect x="10" y="3" width="4" height="3" fill="#BE185D" />
      <rect x="1" y="5" width="14" height="4" fill="#F472B6" />
      <rect x="2" y="4" width="4" height="2" fill="#F9A8D4" />
      <rect x="10" y="4" width="4" height="2" fill="#F9A8D4" />
      <rect x="3" y="5" width="2" height="2" fill="#FFFFFF" />
      <rect x="2" y="9" width="12" height="2" fill="#DB2777" />
      <rect x="4" y="11" width="8" height="2" fill="#BE185D" />
      <rect x="6" y="13" width="4" height="2" fill="#3A1829" />
    </svg>
  );
}

/**
 * Avatar pixel art simpel dan bersih dengan animasi idle halus.
 */
export function PixelMiniAvatar({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className="hero-sprite-idle"
      aria-hidden="true"
    >
      {/* Hijab / Silhouette */}
      <rect x="4" y="1" width="8" height="2" fill="#3A1829" />
      <rect x="3" y="3" width="10" height="8" fill="#3A1829" />
      {/* Face */}
      <rect x="5" y="4" width="6" height="5" fill="#FFE0D6" />
      {/* Eyes */}
      <rect x="6" y="6" width="1" height="1" fill="#3A1829" />
      <rect x="9" y="6" width="1" height="1" fill="#3A1829" />
      {/* Blush */}
      <rect x="5" y="7" width="1" height="1" fill="#F9A8D4" />
      <rect x="10" y="7" width="1" height="1" fill="#F9A8D4" />
      {/* Top / Outfit Accent */}
      <rect x="4" y="11" width="8" height="4" fill="#F472B6" />
      <rect x="6" y="11" width="4" height="4" fill="#F9A8D4" />
      {/* Small Pink Bow Accent */}
      <rect x="10" y="2" width="3" height="2" fill="#F472B6" />
    </svg>
  );
}

export function PixelBotAvatar({ size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="7" y="1" width="2" height="2" fill="#BE185D" />
      <rect x="3" y="3" width="10" height="9" fill="#3A1829" />
      <rect x="4" y="4" width="8" height="7" fill="#F9A8D4" />
      <rect x="5" y="5" width="6" height="4" fill="#3A1829" />
      <rect x="6" y="6" width="2" height="2" fill="#6EE7B7" />
      <rect x="9" y="6" width="2" height="2" fill="#6EE7B7" />
      <rect x="6" y="10" width="4" height="1" fill="#FFFFFF" />
      <rect x="1" y="6" width="2" height="4" fill="#BE185D" />
      <rect x="13" y="6" width="2" height="4" fill="#BE185D" />
      <rect x="4" y="12" width="8" height="3" fill="#F472B6" />
    </svg>
  );
}

export function PixelSkillIcon({ type, size = 28 }) {
  const shapes = {
    html: (
      <>
        <rect x="2" y="2" width="12" height="12" fill="#FDBA74" />
        <rect x="3" y="3" width="10" height="10" fill="#FB923C" />
        <rect x="4" y="7" width="2" height="2" fill="#FFFFFF" />
        <rect x="6" y="5" width="2" height="2" fill="#FFFFFF" />
        <rect x="6" y="9" width="2" height="2" fill="#FFFFFF" />
        <rect x="10" y="7" width="2" height="2" fill="#FFFFFF" />
        <rect x="8" y="5" width="2" height="2" fill="#FFFFFF" />
        <rect x="8" y="9" width="2" height="2" fill="#FFFFFF" />
      </>
    ),
    css: (
      <>
        <rect x="2" y="2" width="12" height="12" fill="#93C5FD" />
        <rect x="3" y="3" width="10" height="10" fill="#60A5FA" />
        <rect x="4" y="5" width="8" height="2" fill="#FFFFFF" />
        <rect x="5" y="8" width="6" height="2" fill="#FFFFFF" />
        <rect x="6" y="11" width="4" height="1" fill="#FFFFFF" />
      </>
    ),
    javascript: (
      <>
        <rect x="2" y="2" width="12" height="12" fill="#FDE68A" />
        <rect x="3" y="3" width="10" height="10" fill="#FBBF24" />
        <rect x="4" y="6" width="3" height="6" fill="#3A1829" />
        <rect x="3" y="10" width="3" height="2" fill="#3A1829" />
        <rect x="9" y="6" width="4" height="2" fill="#3A1829" />
        <rect x="9" y="8" width="3" height="2" fill="#3A1829" />
        <rect x="10" y="10" width="3" height="2" fill="#3A1829" />
      </>
    ),
    'react-native': (
      <>
        <rect x="4" y="1" width="8" height="14" fill="#3A1829" />
        <rect x="5" y="2" width="6" height="11" fill="#E0F2FE" />
        <rect x="7" y="6" width="2" height="2" fill="#0284C7" />
        <rect x="5" y="5" width="6" height="1" fill="#38BDF8" />
        <rect x="5" y="8" width="6" height="1" fill="#38BDF8" />
        <rect x="7" y="14" width="2" height="1" fill="#F9A8D4" />
      </>
    ),
    laravel: (
      <>
        <rect x="2" y="2" width="12" height="12" fill="#FFE4E6" />
        <rect x="3" y="4" width="3" height="8" fill="#E11D48" />
        <rect x="6" y="9" width="4" height="3" fill="#F43F5E" />
        <rect x="10" y="4" width="3" height="8" fill="#BE123C" />
        <rect x="5" y="3" width="6" height="2" fill="#FDA4AF" />
      </>
    ),
    backend: (
      <>
        <rect x="2" y="2" width="12" height="5" fill="#F9A8D4" />
        <rect x="2" y="9" width="12" height="5" fill="#F472B6" />
        <rect x="4" y="4" width="2" height="1" fill="#3A1829" />
        <rect x="4" y="11" width="2" height="1" fill="#3A1829" />
        <rect x="9" y="4" width="3" height="1" fill="#059669" />
        <rect x="9" y="11" width="3" height="1" fill="#059669" />
      </>
    ),
    database: (
      <>
        <rect x="3" y="2" width="10" height="3" fill="#A7F3D0" />
        <rect x="3" y="6" width="10" height="3" fill="#6EE7B7" />
        <rect x="3" y="10" width="10" height="4" fill="#34D399" />
        <rect x="5" y="3" width="2" height="1" fill="#065F46" />
        <rect x="5" y="7" width="2" height="1" fill="#065F46" />
        <rect x="5" y="11" width="2" height="1" fill="#065F46" />
      </>
    ),
    figma: (
      <>
        <rect x="4" y="2" width="4" height="4" fill="#FB7185" />
        <rect x="8" y="2" width="4" height="4" fill="#FDBA74" />
        <rect x="4" y="6" width="4" height="4" fill="#C084FC" />
        <rect x="8" y="6" width="4" height="4" fill="#38BDF8" />
        <rect x="4" y="10" width="4" height="4" fill="#34D399" />
      </>
    ),
    canva: (
      <>
        <rect x="2" y="2" width="12" height="12" fill="#A5F3FC" />
        <rect x="4" y="4" width="8" height="8" fill="#06B6D4" />
        <rect x="6" y="5" width="4" height="2" fill="#FFFFFF" />
        <rect x="5" y="7" width="2" height="3" fill="#FFFFFF" />
        <rect x="6" y="10" width="4" height="2" fill="#FFFFFF" />
      </>
    ),
    word: (
      <>
        <rect x="3" y="2" width="10" height="12" fill="#3B82F6" />
        <rect x="4" y="3" width="8" height="10" fill="#2563EB" />
        <rect x="5" y="5" width="1" height="5" fill="#FFFFFF" />
        <rect x="7" y="7" width="2" height="3" fill="#FFFFFF" />
        <rect x="10" y="5" width="1" height="5" fill="#FFFFFF" />
        <rect x="6" y="10" width="4" height="1" fill="#FFFFFF" />
      </>
    ),
    git: (
      <>
        <rect x="3" y="2" width="3" height="3" fill="#FB7185" />
        <rect x="3" y="11" width="3" height="3" fill="#FB7185" />
        <rect x="10" y="6" width="3" height="3" fill="#BE185D" />
        <rect x="4" y="5" width="2" height="6" fill="#3A1829" />
        <rect x="6" y="7" width="4" height="2" fill="#3A1829" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {shapes[type] || shapes.html}
    </svg>
  );
}

/**
 * Ilustrasi pixel art untuk proyek CarRental yang belum memiliki tangkapan layar foto.
 */
export function PixelCarRentalScene() {
  return (
    <svg
      viewBox="0 0 320 180"
      className="w-full h-full"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Background Pastel Window */}
      <rect x="0" y="0" width="320" height="180" fill="#FFEAF2" />
      <rect x="16" y="14" width="288" height="152" fill="#FFFFFF" />
      <rect x="16" y="14" width="288" height="3" fill="#3A1829" />
      <rect x="16" y="163" width="288" height="3" fill="#3A1829" />
      <rect x="16" y="14" width="3" height="152" fill="#3A1829" />
      <rect x="301" y="14" width="3" height="152" fill="#3A1829" />

      {/* Header Bar */}
      <rect x="19" y="17" width="282" height="22" fill="#F9A8D4" />
      <rect x="19" y="39" width="282" height="2" fill="#3A1829" />
      <rect x="28" y="24" width="8" height="8" fill="#BE185D" />
      <rect x="42" y="24" width="8" height="8" fill="#FBBF24" />
      <rect x="56" y="24" width="8" height="8" fill="#34D399" />
      <rect x="220" y="24" width="68" height="8" fill="#FFFFFF" />

      {/* Road & Sky Showcase */}
      <rect x="28" y="50" width="164" height="104" fill="#FCE7F3" />
      <rect x="28" y="122" width="164" height="32" fill="#6B3B54" />
      <rect x="42" y="136" width="24" height="4" fill="#FFEAF2" />
      <rect x="86" y="136" width="24" height="4" fill="#FFEAF2" />
      <rect x="130" y="136" width="24" height="4" fill="#FFEAF2" />

      {/* Pixel Pastel Car */}
      <rect x="66" y="84" width="76" height="18" fill="#F472B6" />
      <rect x="52" y="100" width="108" height="22" fill="#DB2777" />
      <rect x="74" y="88" width="24" height="12" fill="#E0F2FE" />
      <rect x="104" y="88" width="28" height="12" fill="#E0F2FE" />
      <rect x="150" y="106" width="10" height="6" fill="#FEF3C7" />
      {/* Wheels */}
      <rect x="64" y="116" width="20" height="16" fill="#3A1829" />
      <rect x="70" y="120" width="8" height="8" fill="#FFFFFF" />
      <rect x="126" y="116" width="20" height="16" fill="#3A1829" />
      <rect x="132" y="120" width="8" height="8" fill="#FFFFFF" />

      {/* Side Booking Summary Cards */}
      <rect x="202" y="50" width="88" height="46" fill="#D1FAE5" />
      <rect x="212" y="60" width="46" height="8" fill="#065F46" />
      <rect x="212" y="74" width="66" height="6" fill="#34D399" />

      <rect x="202" y="104" width="88" height="50" fill="#FFEAF2" />
      <rect x="212" y="114" width="54" height="8" fill="#BE185D" />
      <rect x="212" y="128" width="66" height="6" fill="#F472B6" />
      <rect x="212" y="140" width="44" height="6" fill="#3A1829" opacity="0.25" />
    </svg>
  );
}

export function PixelProjectThumb({ scene }) {
  if (scene === 'car-rental') {
    return <PixelCarRentalScene />;
  }

  return (
    <svg viewBox="0 0 320 180" className="w-full h-full" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="0" y="0" width="320" height="180" fill="#FFEAF2" />
      <rect x="24" y="20" width="272" height="140" fill="#FFFFFF" />
      <rect x="24" y="20" width="272" height="22" fill="#F9A8D4" />
      <rect x="38" y="56" width="120" height="88" fill="#FCE7F3" />
      <rect x="172" y="56" width="110" height="40" fill="#D1FAE5" />
      <rect x="172" y="104" width="110" height="40" fill="#FDE68A" />
    </svg>
  );
}

export function PixelIcon({ name, size = 20 }) {
  switch (name) {
    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="4" y="2" width="2" height="2" fill="#3A1829" />
          <rect x="10" y="2" width="2" height="2" fill="#3A1829" />
          <rect x="3" y="4" width="10" height="7" fill="#3A1829" />
          <rect x="5" y="6" width="2" height="2" fill="#F9A8D4" />
          <rect x="9" y="6" width="2" height="2" fill="#F9A8D4" />
          <rect x="5" y="11" width="6" height="3" fill="#3A1829" />
          <rect x="2" y="10" width="2" height="2" fill="#3A1829" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="2" width="10" height="10" fill="#10B981" />
          <rect x="3" y="12" width="3" height="2" fill="#10B981" />
          <rect x="5" y="5" width="2" height="4" fill="#FFFFFF" />
          <rect x="7" y="8" width="4" height="2" fill="#FFFFFF" />
        </svg>
      );
    case 'email':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" fill="#3A1829" />
          <rect x="3" y="4" width="10" height="8" fill="#FFFFFF" />
          <rect x="3" y="4" width="2" height="2" fill="#F472B6" />
          <rect x="5" y="6" width="2" height="2" fill="#F472B6" />
          <rect x="7" y="8" width="2" height="2" fill="#BE185D" />
          <rect x="9" y="6" width="2" height="2" fill="#F472B6" />
          <rect x="11" y="4" width="2" height="2" fill="#F472B6" />
        </svg>
      );
    case 'menu':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="3" width="12" height="2" fill="#3A1829" />
          <rect x="2" y="7" width="12" height="2" fill="#3A1829" />
          <rect x="2" y="11" width="12" height="2" fill="#3A1829" />
        </svg>
      );
    case 'sound-on':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="6" width="3" height="4" fill="#065F46" />
          <rect x="5" y="4" width="2" height="8" fill="#065F46" />
          <rect x="7" y="3" width="2" height="10" fill="#065F46" />
          <rect x="11" y="5" width="2" height="6" fill="#10B981" />
          <rect x="13" y="4" width="1" height="8" fill="#065F46" />
        </svg>
      );
    case 'sound-off':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="6" width="3" height="4" fill="#3A1829" />
          <rect x="5" y="4" width="2" height="8" fill="#3A1829" />
          <rect x="7" y="3" width="2" height="10" fill="#3A1829" />
          <rect x="11" y="5" width="2" height="2" fill="#BE185D" />
          <rect x="13" y="7" width="2" height="2" fill="#BE185D" />
          <rect x="11" y="9" width="2" height="2" fill="#BE185D" />
        </svg>
      );
  }
}
