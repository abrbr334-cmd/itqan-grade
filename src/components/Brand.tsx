import React from 'react';
export function BrandMark({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M40 5 70 22v36L40 75 10 58V22L40 5Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M25 26h14v30H25V26Zm17 0h13v30H42V26Z"
        fill="currentColor"
        fillOpacity=".10"
      />
      <path
        d="M25 25v31h12l3 4 3-4h12V25H44l-4 4-4-4H25Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="m30 40 7 7 15-17"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand">
      <BrandMark />
      <span>
        <strong>
          إتقان<span className="brand-dot">.</span>
        </strong>
        {!compact && <small>أول ثانوي، بخطوة أوضح</small>}
      </span>
    </span>
  );
}
export function LearningSculpture() {
  return (
    <div className="learning-sculpture" aria-hidden="true">
      <div className="sculpture-grid" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      <div className="sculpture-core">
        <BrandMark />
      </div>
      <span className="orbit-chip chip-top">فهم أعمق</span>
      <span className="orbit-chip chip-bottom">خطوة كل يوم</span>
      <span className="sculpture-coordinate">01 / LEARN WITH PURPOSE</span>
    </div>
  );
}
export function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M21.6 12.2c0-.7-.1-1.4-.2-2.1H12v4h5.4a4.6 4.6 0 0 1-2 3v2.5h3.3c1.9-1.8 2.9-4.3 2.9-7.4Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 5-.9 6.7-2.4l-3.3-2.5c-.9.6-2 1-3.4 1-2.6 0-4.9-1.8-5.7-4.1H2.9v2.6A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.3 14a6 6 0 0 1 0-4V7.4H2.9a10 10 0 0 0 0 9.2L6.3 14Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.8A9.6 9.6 0 0 0 12 2a10 10 0 0 0-9.1 5.4L6.3 10C7.1 7.7 9.4 5.9 12 5.9Z"
      />
    </svg>
  );
}
