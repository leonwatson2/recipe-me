import { motion } from "framer-motion";

export function YummLogo() {
  return (
    <svg
      aria-hidden="true"
      className="yumm-logo stroke-white"
      height="100%"
      width="100%"
      viewBox="0 0 200 250"
    >
      <g scale={1.4}>
        <motion.rect
          rx="18"
          x="0"
          y="10"
          width="160"
          height="200"
          fill="none"
          strokeWidth="12"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1.01 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          d="M55 37c-20 -2.5,-20 30.5, 0 25 m 0 2 l 0 25 m 0 2 l 45 0"
        />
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
