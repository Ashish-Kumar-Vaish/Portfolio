import { useEffect, useRef, useState } from "react";

const CENTER = 120;
const MARKER_COUNT = 12;

const DOT_STEP = 2.35;
const DOT_RADIUS = 1.08;
const DOT_GAP = 1;
const DIGIT_ROWS = 7;
const DIAL_STAMP_Y = 84;
const MATRIX_START_Y = 149;
const COLON_DIM_OPACITY = "0.25";

const DOT_GLYPHS = {
  0: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  1: ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  2: ["01110", "10001", "00001", "00110", "01000", "10000", "11111"],
  3: ["01110", "10001", "00001", "00110", "00001", "10001", "01110"],
  4: ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  5: ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  6: ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  7: ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  8: ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  9: ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  ":": ["0", "0", "1", "0", "1", "0", "0"],
};

const IST_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

const getDelhiTime = (date = new Date()) => {
  const parts = IST_FORMATTER.formatToParts(date);
  const read = (type) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);

  return {
    hours: read("hour") % 24,
    minutes: read("minute"),
    seconds: read("second"),
    milliseconds: date.getMilliseconds(),
  };
};

const pad = (value) => String(value).padStart(2, "0");

const formatHourMinute = ({ hours, minutes }) =>
  `${pad(hours)}:${pad(minutes)}`;

const MARKERS = Array.from({ length: MARKER_COUNT }, (_, index) => ({
  index,
  angle: index * 30,
  isCardinal: index % 3 === 0,
}));

const buildDotMatrix = (text, centerX, startY) => {
  const chars = Array.from(text);
  const totalColumns = chars.reduce(
    (sum, char, index) =>
      sum +
      DOT_GLYPHS[char][0].length +
      (index < chars.length - 1 ? DOT_GAP : 0),
    0,
  );
  const startX = centerX - ((totalColumns - 1) * DOT_STEP) / 2;
  const dots = [];
  const colonDots = [];
  let columnOffset = 0;

  chars.forEach((char) => {
    const glyph = DOT_GLYPHS[char];
    const target = char === ":" ? colonDots : dots;

    for (let row = 0; row < DIGIT_ROWS; row += 1) {
      for (let col = 0; col < glyph[row].length; col += 1) {
        if (glyph[row][col] === "1") {
          target.push({
            key: `${char}-${columnOffset}-${row}-${col}`,
            cx: startX + (columnOffset + col) * DOT_STEP,
            cy: startY + row * DOT_STEP,
          });
        }
      }
    }

    columnOffset += glyph[0].length + DOT_GAP;
  });

  return { dots, colonDots };
};

const DelhiClock = () => {
  const hourHandRef = useRef(null);
  const minuteHandRef = useRef(null);
  const secondHandRef = useRef(null);
  const colonRef = useRef(null);
  const [displayTime, setDisplayTime] = useState(() =>
    formatHourMinute(getDelhiTime()),
  );
  const lastDisplayRef = useRef(displayTime);
  const lastColonVisibleRef = useRef(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let frame = 0;
    let interval = 0;

    const applyClock = (smooth) => {
      const time = getDelhiTime();
      const secondProgress = smooth
        ? time.seconds + time.milliseconds / 1000
        : time.seconds;
      const minuteProgress = time.minutes + secondProgress / 60;
      const hourProgress = (time.hours % 12) + minuteProgress / 60;

      hourHandRef.current?.setAttribute(
        "transform",
        `rotate(${(hourProgress * 30).toFixed(2)} ${CENTER} ${CENTER})`,
      );

      minuteHandRef.current?.setAttribute(
        "transform",
        `rotate(${(minuteProgress * 6).toFixed(2)} ${CENTER} ${CENTER})`,
      );

      secondHandRef.current?.setAttribute(
        "transform",
        `rotate(${(secondProgress * 6).toFixed(2)} ${CENTER} ${CENTER})`,
      );

      const colonVisible = reduceMotion || time.seconds % 2 === 0;

      if (colonVisible !== lastColonVisibleRef.current) {
        lastColonVisibleRef.current = colonVisible;

        colonRef.current?.setAttribute(
          "opacity",
          colonVisible ? "1" : COLON_DIM_OPACITY,
        );
      }

      const nextDisplay = formatHourMinute(time);

      if (nextDisplay !== lastDisplayRef.current) {
        lastDisplayRef.current = nextDisplay;

        setDisplayTime(nextDisplay);
      }
    };

    const tick = () => {
      applyClock(true);
      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(interval);

      if (document.hidden) {
        return;
      }

      if (reduceMotion) {
        applyClock(false);

        interval = window.setInterval(() => applyClock(false), 1000);
      } else {
        tick();
      }
    };

    start();
    document.addEventListener("visibilitychange", start);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  const { dots, colonDots } = buildDotMatrix(
    displayTime,
    CENTER,
    MATRIX_START_Y,
  );

  return (
    <div className="flex items-center justify-center">
      <div className="relative aspect-square w-[min(62vw,290px)]">
        <svg
          viewBox="0 0 240 240"
          className="h-full w-full overflow-visible"
          role="img"
          aria-label={`Analog and digital clock showing ${displayTime} IST in Delhi, India`}
        >
          {MARKERS.map(({ index, angle, isCardinal }) =>
            isCardinal ? (
              <rect
                key={index}
                x={CENTER - 3.25}
                y="14"
                width="6.5"
                height="24"
                rx="3.25"
                className="fill-accent"
                transform={`rotate(${angle} ${CENTER} ${CENTER})`}
              />
            ) : (
              <rect
                key={index}
                x={CENTER - 2}
                y="20.5"
                width="4"
                height="11"
                rx="2"
                className="fill-ink"
                transform={`rotate(${angle} ${CENTER} ${CENTER})`}
              />
            ),
          )}

          <text
            x={CENTER}
            y={DIAL_STAMP_Y}
            textAnchor="middle"
            className="fill-ink-2/85 font-mono text-[7px] font-bold tracking-[0.26em] uppercase"
          >
            DELHI, INDIA
          </text>

          <g className="fill-ink-2/85">
            {dots.map((dot) => (
              <circle key={dot.key} cx={dot.cx} cy={dot.cy} r={DOT_RADIUS} />
            ))}
            <g ref={colonRef} className="transition-opacity duration-200">
              {colonDots.map((dot) => (
                <circle key={dot.key} cx={dot.cx} cy={dot.cy} r={DOT_RADIUS} />
              ))}
            </g>
          </g>

          {/* Hour hand */}
          <g ref={hourHandRef}>
            <line
              x1={CENTER}
              y1={CENTER + 14}
              x2={CENTER}
              y2={CENTER - 52}
              className="stroke-ink"
              strokeWidth="5.2"
              strokeLinecap="round"
            />
          </g>

          {/* Minute hand */}
          <g ref={minuteHandRef}>
            <line
              x1={CENTER}
              y1={CENTER + 16}
              x2={CENTER}
              y2={CENTER - 80}
              className="stroke-ink"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </g>

          {/* Second hand */}
          <g ref={secondHandRef}>
            <line
              x1={CENTER}
              y1={CENTER + 22}
              x2={CENTER}
              y2={CENTER - 78}
              className="stroke-accent"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <circle
              cx={CENTER}
              cy={CENTER - 78}
              r="4.5"
              className="fill-accent"
            />
            <circle
              cx={CENTER}
              cy={CENTER - 78}
              r="1.8"
              className="fill-paper"
            />
          </g>

          {/* Center pin */}
          <circle cx={CENTER} cy={CENTER} r="4.2" className="fill-ink" />
          <circle cx={CENTER} cy={CENTER} r="1.7" className="fill-paper" />
        </svg>
      </div>
    </div>
  );
};

export default DelhiClock;
