import type { DeviceIcon } from "@/constants/content";

/**
 * Ilustrasi produk perangkat (digambar sendiri, tanpa foto stok/logo merek). Hasil cetak & layar memakai gambar asli
 * aplikasi (template & tema di public/showcase) agar terlihat seperti dipakai sungguhan. viewBox 320×200.
 */
export function DeviceArt({ kind, print, screen }: { kind: DeviceIcon; print?: string; screen?: string }) {
  const id = `d-${kind}`;
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" role="img" aria-hidden>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a4045" />
          <stop offset="1" stopColor="#1f2326" />
        </linearGradient>
        <linearGradient id={`${id}-light`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbfbfc" />
          <stop offset="1" stopColor="#dfe2e6" />
        </linearGradient>
        <radialGradient id={`${id}-glass`} cx="0.35" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#5b6b80" />
          <stop offset="0.55" stopColor="#1b2230" />
          <stop offset="1" stopColor="#0b0e14" />
        </radialGradient>
        <filter id={`${id}-sh`} x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#101828" floodOpacity="0.18" />
        </filter>
      </defs>
      <ellipse cx="160" cy="184" rx="118" ry="7" fill="#101828" opacity="0.08" />
      {kind === "printer" && (
        <g filter={`url(#${id}-sh)`}>
          {/* Strip keluar dari celah depan */}
          {print && <image href={print} x="138" y="8" width="44" height="132" preserveAspectRatio="xMidYMin slice" />}
          <rect x="60" y="62" width="200" height="112" rx="10" fill={`url(#${id}-body)`} />
          <rect x="60" y="62" width="200" height="20" rx="10" fill="#4a5157" />
          <rect x="120" y="76" width="80" height="6" rx="3" fill="#0d0f11" />
          <rect x="76" y="98" width="168" height="62" rx="6" fill="#2a2f33" />
          <rect x="84" y="108" width="40" height="10" rx="2" fill="#3d454b" />
          <circle cx="230" cy="113" r="4" fill="#3ddc84" />
          <rect x="84" y="140" width="152" height="3" rx="1.5" fill="#3d454b" />
        </g>
      )}
      {kind === "selphy" && (
        <g filter={`url(#${id}-sh)`}>
          {print && <image href={print} x="112" y="14" width="96" height="70" preserveAspectRatio="xMidYMin slice" />}
          <rect x="82" y="72" width="156" height="102" rx="22" fill={`url(#${id}-light)`} />
          <rect x="82" y="72" width="156" height="102" rx="22" fill="none" stroke="#c9ced4" />
          <rect x="104" y="80" width="112" height="6" rx="3" fill="#b9bfc6" />
          <rect x="104" y="100" width="58" height="40" rx="5" fill="#1d2328" />
          <rect x="108" y="104" width="50" height="32" rx="3" fill="#3d7bff" opacity="0.55" />
          <circle cx="196" cy="114" r="11" fill="#e9ecef" stroke="#c9ced4" />
          <circle cx="196" cy="114" r="4" fill="#c9ced4" />
          <rect x="182" y="134" width="28" height="5" rx="2.5" fill="#c9ced4" />
        </g>
      )}
      {kind === "camera" && (
        <g filter={`url(#${id}-sh)`}>
          <path d="M120 54 h44 l8 -14 h-60 z" fill="#2c3135" />
          <rect x="70" y="52" width="180" height="112" rx="14" fill={`url(#${id}-body)`} />
          <rect x="70" y="52" width="40" height="112" rx="14" fill="#16191c" />
          <rect x="82" y="40" width="18" height="10" rx="3" fill="#2c3135" />
          <circle cx="182" cy="110" r="50" fill="#2a2f33" />
          <circle cx="182" cy="110" r="44" fill="#131619" />
          <circle cx="182" cy="110" r="34" fill={`url(#${id}-glass)`} />
          <circle cx="182" cy="110" r="16" fill="#0b0e14" />
          <ellipse cx="170" cy="97" rx="9" ry="5" fill="#ffffff" opacity="0.35" />
          <circle cx="232" cy="66" r="4" fill="#f1702c" />
        </g>
      )}
      {kind === "hdmi" && (
        <g filter={`url(#${id}-sh)`}>
          <path d="M60 128 C 30 128, 30 70, 70 70" stroke="#2c3135" strokeWidth="7" fill="none" strokeLinecap="round" />
          <rect x="66" y="62" width="22" height="16" rx="3" fill="#3a4045" />
          <path d="M260 128 C 290 128, 296 96, 300 80" stroke="#2c3135" strokeWidth="6" fill="none" strokeLinecap="round" />
          <rect x="92" y="96" width="150" height="64" rx="12" fill={`url(#${id}-body)`} />
          <rect x="84" y="114" width="12" height="28" rx="2" fill="#5a6168" />
          <rect x="240" y="118" width="18" height="20" rx="2" fill="#5a6168" />
          <rect x="112" y="122" width="54" height="5" rx="2.5" fill="#4a5157" />
          <circle cx="222" cy="112" r="3.5" fill="#3d7bff" />
          {/* Kamera kecil di belakang */}
          <rect x="140" y="34" width="70" height="44" rx="7" fill="#3a4045" />
          <circle cx="182" cy="56" r="17" fill="#131619" />
          <circle cx="182" cy="56" r="11" fill={`url(#${id}-glass)`} />
        </g>
      )}
      {kind === "webcam" && (
        <g filter={`url(#${id}-sh)`}>
          <rect x="70" y="112" width="180" height="64" rx="6" fill="#e9ecef" stroke="#d0d5dd" />
          <rect x="78" y="118" width="164" height="52" rx="3" fill="#cfd6df" />
          <path d="M140 104 h40 l8 14 h-56 z" fill="#2c3135" />
          <rect x="104" y="60" width="112" height="46" rx="23" fill={`url(#${id}-body)`} />
          <circle cx="160" cy="83" r="17" fill="#131619" />
          <circle cx="160" cy="83" r="11" fill={`url(#${id}-glass)`} />
          <ellipse cx="156" cy="79" rx="4" ry="2.5" fill="#ffffff" opacity="0.4" />
          <circle cx="198" cy="83" r="3" fill="#3ddc84" />
        </g>
      )}
      {kind === "laptop" && (
        <g filter={`url(#${id}-sh)`}>
          <rect x="74" y="26" width="172" height="112" rx="8" fill="#1f2326" />
          {screen && <image href={screen} x="81" y="33" width="158" height="98" preserveAspectRatio="xMidYMid slice" />}
          <path d="M52 140 h216 l-10 22 h-196 z" fill="#c9ced4" />
          <path d="M52 140 h216 v4 h-216 z" fill="#e4e7ec" />
          <rect x="138" y="146" width="44" height="6" rx="3" fill="#aab1b9" />
        </g>
      )}
    </svg>
  );
}
