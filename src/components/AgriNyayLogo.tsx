interface AgriNyayLogoProps {
  variant?: 'light-bg' | 'dark-bg';
  size?: 'md' | 'lg';
}

export function AgriNyayLogo({ variant = 'light-bg', size = 'md' }: AgriNyayLogoProps) {
  const iconSize = size === 'lg' ? 48 : 42;
  const textSize = size === 'lg' ? 'text-2xl' : 'text-[22px]';

  return (
    <div className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer Golden Sunrise Arc */}
        <path
          d="M12 31C12 19.954 20.954 11 32 11C39.2 11 45.51 14.8 49.04 20.5"
          stroke="#F59E0B"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Inner Green Leaf Crest */}
        <path
          d="M44 18C47.5 21.2 49.5 25.8 49.5 31"
          stroke="#4D9A22"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Farmer Head & Turban */}
        <circle cx="24" cy="23.5" r="4" fill="#174D1B" />
        <path
          d="M19.5 21.5C20.5 18.5 26.5 18 28.5 21C25.5 20.5 22 21 19.5 21.5Z"
          fill="#2E7D32"
        />
        <path
          d="M16.5 35.5C17 30.8 20 28.5 24 28.5C27.5 28.5 30 30.5 30.8 34.5L16.5 35.5Z"
          fill="#174D1B"
        />
        {/* Market Chart Tablet */}
        <rect
          x="32"
          y="23"
          width="16"
          height="13"
          rx="2.5"
          fill="#FFFFFF"
          stroke="#174D1B"
          strokeWidth="2"
        />
        <rect x="35" y="30" width="2.2" height="4" rx="0.5" fill="#4D9A22" />
        <rect x="38.8" y="28" width="2.2" height="6" rx="0.5" fill="#4D9A22" />
        <rect x="42.6" y="25.5" width="2.2" height="8.5" rx="0.5" fill="#84CC16" />
        {/* Wireless Signal Arcs */}
        <path
          d="M43 19.5C44.5 19.5 45.8 20.2 46.5 21.3"
          stroke="#174D1B"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M43.2 16.8C45.8 16.8 48 18 49.2 19.8"
          stroke="#4D9A22"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Sweeping Green Crop Furrows */}
        <path
          d="M11 39C19 35.5 31 36.5 49 41.5C43.5 47 36 50.5 27.5 50.5C19.5 50.5 13.5 45.5 11 39Z"
          fill="#2E7D32"
        />
        <path
          d="M14 43.5C22.5 40 34 41.5 47.5 45.5C42.5 50.5 35.5 53 28 53C21 53 16.2 49 14 43.5Z"
          fill="#65B72C"
        />
        <path
          d="M21 49.5C28 46.5 38 47 48.5 48.5C44.5 52.5 38.5 55 32 55C27.5 55 23.8 52.8 21 49.5Z"
          fill="#174D1B"
        />
      </svg>
      <span className={`font-extrabold tracking-tight leading-none ${textSize}`}>
        <span className={variant === 'dark-bg' ? 'text-white' : 'text-[#174D1B]'}>Agri</span>
        <span className={variant === 'dark-bg' ? 'text-[#9BE62D]' : 'text-[#529D26]'}>Nyay</span>
      </span>
    </div>
  );
}
