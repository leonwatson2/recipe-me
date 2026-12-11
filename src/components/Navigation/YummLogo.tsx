import { motion } from "framer-motion";

export function YummLogo() {
  const gingerbreadSeason = isGingerbreadSeason();

  return (
    <svg
      aria-hidden="true"
      className={`yumm-logo stroke-white ${gingerbreadSeason ? "yumm-logo-seasonal" : ""}`}
      height="100%"
      width="100%"
      viewBox="0 0 200 250"
    >
      <g scale={1.4}>
        <motion.rect
          className={gingerbreadSeason ? "yumm-logo-gingerbread-frame" : undefined}
          rx="18"
          x="0"
          y="10"
          width="160"
          height="200"
          fill="none"
          strokeWidth="12"
          initial={gingerbreadSeason ? false : { pathLength: 0 }}
          animate={gingerbreadSeason ? undefined : { pathLength: 1.01 }}
          transition={gingerbreadSeason ? undefined : { duration: 1.2, delay: 0.5 }}
          d="M55 37c-20 -2.5,-20 30.5, 0 25 m 0 2 l 0 25 m 0 2 l 45 0"
        />
        {gingerbreadSeason && <GingerbreadDecorations />}
        <g className="yumm-logo-hat">
          <motion.g
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, duration: 0.25 }}
          >
            <line
              x1="58"
              x2="105"
              y1="37"
              y2="37"
              strokeLinecap="round"
              strokeWidth="12"
            />
            <path
              strokeLinecap="round"
              fill="none"
              strokeWidth="12"
              d="M55 37c-20 -2.5,-20 30.5, 0 25 m 0 2 l 0 25 m 0 2 l 45 0"
            />
            <path
              d="M102 37c20 -2.5,20 30.5, 0 25 m 0 2 l 0 25"
              strokeLinecap="round"
              fill="none"
              strokeWidth="11"
            />
          </motion.g>
        </g>
        <motion.line
          className="yumm-logo-line yumm-logo-line-1"
          strokeLinecap="round"
          x1="25"
          y1="123"
          x2="132"
          y2="123"
          strokeWidth="14"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.75 }}
        />
        <motion.line
          className="yumm-logo-line yumm-logo-line-2"
          strokeLinecap="round"
          x1="25"
          y1="151"
          x2="132"
          y2="151"
          strokeWidth="14"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.75, delay: 0.23 }}
        />
        <motion.line
          className="yumm-logo-line yumm-logo-line-3"
          strokeLinecap="round"
          x1="25"
          y1="179"
          x2="132"
          y2="179"
          strokeWidth="14"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.75, delay: 0.46 }}
        />
      </g>
    </svg>
  );
}

function isGingerbreadSeason(date = new Date()) {
  const month = date.getMonth();

  if (month === 0) {
    return date.getDate() === 1;
  }

  if (month === 11) {
    return true;
  }

  if (month !== 10) {
    return false;
  }

  const firstNovemberDay = new Date(date.getFullYear(), 10, 1).getDay();
  const thanksgivingDay = 22 + ((4 - firstNovemberDay + 7) % 7);
  return date.getDate() > thanksgivingDay;
}

function GingerbreadDecorations() {
  return (
    <g className="yumm-logo-gingerbread-decorations">
      <circle cx="28" cy="36" r="5" />
      <circle cx="132" cy="36" r="5" />
    </g>
  );
}
