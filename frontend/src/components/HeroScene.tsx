export default function HeroScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 420"
      className={className}
      role="img"
      aria-label="A parent and child resting together on a hill, with the hospital a short path away."
    >
      <defs>
        <linearGradient id="sahaara-sky" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="var(--scene-sky-a)" />
          <stop offset="1" stopColor="var(--scene-sky-b)" />
        </linearGradient>
        <radialGradient id="sahaara-sun-glow">
          <stop offset="0" stopColor="var(--scene-sun)" stopOpacity=".55" />
          <stop offset="1" stopColor="var(--scene-sun)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sahaara-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--scene-hill-front)" />
          <stop offset="1" stopColor="var(--scene-hill-front-deep)" />
        </linearGradient>
      </defs>

      <rect width="600" height="420" rx="30" fill="url(#sahaara-sky)" />

      <circle
        className="scene-glow"
        cx="468"
        cy="94"
        r="104"
        fill="url(#sahaara-sun-glow)"
      />
      <circle
        className="scene-sun"
        cx="468"
        cy="94"
        r="43"
        fill="var(--scene-sun)"
      />

      <g
        stroke="var(--scene-bird)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity=".7"
      >
        <path d="M84 86c8-7 14-7 21 0 7-7 13-7 21 0" />
        <path d="M138 60c5-4.5 9-4.5 13 0 4-4.5 8-4.5 13 0" />
      </g>

      <path
        d="M0 258c92-44 166-24 248 0 92 27 174-34 352-8v170H0Z"
        fill="var(--scene-hill-back)"
      />
      <path
        d="M0 316c104-46 190-14 286 4 102 19 198-36 314-8v108H0Z"
        fill="var(--scene-hill-mid)"
      />
      <path
        d="M0 366c118-34 216-14 318-4 108 11 196-18 282-8v66H0Z"
        fill="url(#sahaara-hill)"
      />

      <g>
        <path
          d="M430 302h118v-84a16 16 0 0 0-16-16h-86a16 16 0 0 0-16 16Z"
          fill="var(--scene-building)"
          stroke="var(--scene-building-line)"
          strokeWidth="2"
        />
        <path
          d="M444 302v-56a10 10 0 0 1 10-10h20a10 10 0 0 1 10 10v56"
          fill="var(--scene-window)"
        />
        <path
          d="M500 302v-40a10 10 0 0 1 10-10h18a10 10 0 0 1 10 10v40"
          fill="var(--scene-window)"
        />
        <path
          d="M460 252v18M451 261h18"
          stroke="var(--color-primary)"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <circle cx="489" cy="184" r="17" fill="var(--color-primary)" />
        <path
          d="M489 176v16M481 184h16"
          stroke="var(--color-on-primary)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M424 302h130"
          stroke="var(--scene-building-line)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      <g>
        <path
          d="M392 302v-34"
          stroke="var(--scene-trunk)"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="392" cy="250" r="20" fill="var(--scene-tree)" />
        <circle cx="377" cy="263" r="13" fill="var(--scene-tree)" />
        <circle cx="406" cy="263" r="12" fill="var(--scene-tree)" />
      </g>

      <path
        d="M150 370c42-24 88-38 137-58 54-22 100-40 154-58"
        fill="none"
        stroke="var(--scene-path)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="1 13"
      />
      <g stroke="var(--scene-building)" strokeWidth="3">
        <circle cx="252" cy="338" r="6.5" fill="var(--color-stay)" />
        <circle cx="339" cy="306" r="6.5" fill="var(--color-food)" />
        <circle cx="424" cy="277" r="6.5" fill="var(--color-transport)" />
      </g>

      <g>
        <path
          d="M178 342c-3-28 1-52 14-64 5 20 2 42-14 64Z"
          fill="var(--scene-leaf)"
          opacity=".9"
        />
        <path
          d="M164 348c-13-15-18-30-16-42 12 7 18 21 16 42Z"
          fill="var(--scene-leaf-deep)"
          opacity=".85"
        />
      </g>

      <g>
        <path
          d="M338 368c-8-18-8-34 0-48 8 14 8 30 0 48Z"
          fill="var(--scene-leaf)"
          opacity=".7"
        />
        <path
          d="M356 372c-2-14 2-26 11-34 2 12-2 24-11 34Z"
          fill="var(--scene-leaf-deep)"
          opacity=".7"
        />
      </g>

      <g>
        <ellipse
          cx="208"
          cy="370"
          rx="52"
          ry="8"
          fill="var(--scene-shadow)"
          opacity=".35"
        />
        <path
          d="M176 360c-3-30 2-58 10-80h30c9 24 14 52 11 80Z"
          fill="var(--color-primary)"
        />
        <path
          d="M193 280c8 18 12 42 13 80h-20c2-34-1-60-9-80Z"
          fill="var(--color-primary-soft)"
          opacity=".85"
        />
        <circle cx="201" cy="246" r="19" fill="var(--scene-skin)" />
        <path
          d="M182 247c0-17 8-28 20-28 11 0 19 9 19 23-8-4-15-9-20-16-3 9-9 16-19 21Z"
          fill="var(--scene-hair)"
        />
        <circle cx="220" cy="241" r="6" fill="var(--scene-hair)" />
        <path
          d="M185 302c-9 14-13 31-11 48"
          stroke="var(--scene-skin)"
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M232 300c10 10 15 21 16 34"
          stroke="var(--scene-skin)"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      <g>
        <ellipse
          cx="268"
          cy="372"
          rx="32"
          ry="6"
          fill="var(--scene-shadow)"
          opacity=".3"
        />
        <path
          d="M251 363c-2-22 0-41 6-56h20c7 17 10 36 8 56Z"
          fill="var(--color-sage)"
        />
        <circle cx="268" cy="292" r="13" fill="var(--scene-skin)" />
        <path
          d="M255 292c0-11 6-18 14-18 7 0 12 6 12 15-5-2-9-5-12-10-2 6-6 10-14 13Z"
          fill="var(--scene-hair)"
        />
        <path
          d="M258 312c-5 8-8 17-8 27"
          stroke="var(--scene-skin)"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      <path
        d="M244 338c5-2 9-2 13 0"
        stroke="var(--scene-skin)"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />

      <g>
        <rect
          x="147"
          y="332"
          width="30"
          height="34"
          rx="9"
          fill="var(--scene-bag)"
        />
        <path
          d="M154 332v-6a8 8 0 0 1 16 0v6"
          fill="none"
          stroke="var(--scene-bag)"
          strokeWidth="3"
        />
      </g>

      <g fill="var(--color-saffron)" opacity=".65">
        <circle cx="92" cy="356" r="3" />
        <circle cx="106" cy="365" r="2" />
        <circle cx="312" cy="386" r="2.5" />
        <circle cx="326" cy="378" r="1.8" />
      </g>
    </svg>
  );
}
