const ARROW_PATHS = {
  "up-right": "M6 18 18 6M8 6h10v10",
  up: "M12 21V3M5 10l7-7 7 7",
  down: "M12 3v18M5 14l7 7 7-7",
  right: "M3 12h18M14 5l7 7-7 7",
  left: "M21 12H3M10 5l-7 7 7 7",
};

const Arrow = ({ direction = "up-right", size = 24, className = "" }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d={ARROW_PATHS[direction] || ARROW_PATHS["up-right"]}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

export default Arrow;
