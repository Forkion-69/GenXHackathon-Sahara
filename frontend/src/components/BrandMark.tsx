export default function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="20" cy="17" r="7.2" fill="var(--color-primary)" />
      <path
        d="M19.6 35c-6.7-2.2-10.8-7.4-11-14.6 5.5.7 9.7 4.7 11 14.6Z"
        fill="var(--color-sage)"
      />
      <path
        d="M20.4 35c6.7-2.2 10.8-7.4 11-14.6-5.5.7-9.7 4.7-11 14.6Z"
        fill="var(--color-primary-soft)"
      />
      <path
        d="M20 30.5v-7"
        stroke="var(--color-ink)"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity=".45"
      />
      <circle cx="29.8" cy="8.4" r="1.6" fill="var(--color-saffron)" />
    </svg>
  );
}
