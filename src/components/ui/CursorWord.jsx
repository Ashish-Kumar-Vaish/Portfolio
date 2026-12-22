import { useEffect, useRef } from "react";

const MIN_WEIGHT = 200;
const MAX_WEIGHT = 800;
const BASE_WEIGHT = 500;
const WEIGHT_STEP = 50;
const WEIGHT_SWING = 560;
const FIELD_SIGMA_X = 0.18;
const FIELD_SIGMA_Y = 0.21;
const INTENSITY_LERP = 0.12;
const POINTER_LERP = 0.18;
const INTENSITY_EPSILON = 0.002;
const POINTER_EPSILON = 0.0005;
const SOLVER_ITERATIONS = 16;
const RESIZE_DEBOUNCE_MS = 150;
const SETTLE_TIMEOUT_MS = 1400;
const MIN_WAVE_AMP_EM = 0.014;
const MAX_WAVE_AMP_DELTA_EM = 0.062;
const LINE_WAVE_DELAY_STEP_S = -0.12;

const WEIGHT_TABLE = Array.from(
  { length: (MAX_WEIGHT - MIN_WEIGHT) / WEIGHT_STEP + 1 },
  (_, index) => MIN_WEIGHT + index * WEIGHT_STEP,
);
const BASE_WEIGHT_INDEX = WEIGHT_TABLE.indexOf(BASE_WEIGHT);

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const widthAt = (widths, weight) => {
  const position =
    (clamp(weight, MIN_WEIGHT, MAX_WEIGHT) - MIN_WEIGHT) / WEIGHT_STEP;
  const index = Math.min(widths.length - 1, Math.floor(position));
  const next = Math.min(widths.length - 1, index + 1);
  const mix = position - index;

  return widths[index] * (1 - mix) + widths[next] * mix;
};

const buildLineEntries = (lines) => {
  const entries = [];
  let cursor = 0;

  for (const line of lines) {
    entries.push({ line, lineStart: cursor });
    cursor += line.length;
  }

  return entries;
};

const CursorWord = ({
  text = "",
  lines,
  className = "",
  lineClassName = "",
  offset = 0,
}) => {
  const rootRef = useRef(null);
  const lineTexts = Array.isArray(lines) && lines.length ? lines : [text];
  const lineEntries = buildLineEntries(lineTexts);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return undefined;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    if (reduceMotion || !finePointer) {
      return undefined;
    }

    let nodes = [...root.querySelectorAll("[data-cursor-char]")];

    if (!nodes.length) {
      return undefined;
    }

    const metrics = {
      widths: [],
      centers: [],
      baseWidth: 0,
    };

    let disposed = false;
    let frame = 0;
    let resizeTimer = 0;
    let settleTimer = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let targetX = 0.5;
    let targetY = 0.5;
    let intensity = 0;
    let targetIntensity = 0;
    let cachedRect = null;
    let lastWeights = [];
    let lastAmps = [];

    const measure = () => {
      nodes = [...root.querySelectorAll("[data-cursor-char]")];

      if (!nodes.length) {
        return;
      }

      const weightsByChar = nodes.map(() => new Array(WEIGHT_TABLE.length));

      WEIGHT_TABLE.forEach((weight, weightIndex) => {
        const value = String(weight);
        nodes.forEach((node) => node.style.setProperty("--wght", value));
        nodes.forEach((node, nodeIndex) => {
          weightsByChar[nodeIndex][weightIndex] = node.offsetWidth;
        });
      });

      const baseValue = String(BASE_WEIGHT);
      nodes.forEach((node) => node.style.setProperty("--wght", baseValue));
      metrics.widths = weightsByChar;
      lastWeights = nodes.map(() => baseValue);
      lastAmps = nodes.map(() => "");

      const rootRect = root.getBoundingClientRect();
      cachedRect = rootRect;

      metrics.centers = nodes.map((node) => {
        const rect = node.getBoundingClientRect();

        return {
          x: (rect.left + rect.width / 2 - rootRect.left) / rootRect.width,
          y: (rect.top + rect.height / 2 - rootRect.top) / rootRect.width,
        };
      });

      metrics.baseWidth = metrics.widths.reduce(
        (total, widths) => total + widths[BASE_WEIGHT_INDEX],
        0,
      );
    };

    const solve = (x, y, amount) => {
      if (!metrics.widths.length) {
        return null;
      }

      const gaussians = metrics.centers.map((center) => {
        const distanceX = center.x - x;
        const distanceY = center.y - y;

        return Math.exp(
          -(
            (distanceX * distanceX) / (2 * FIELD_SIGMA_X * FIELD_SIGMA_X) +
            (distanceY * distanceY) / (2 * FIELD_SIGMA_Y * FIELD_SIGMA_Y)
          ),
        );
      });

      const average =
        gaussians.reduce((total, value) => total + value, 0) / gaussians.length;

      const weightsFor = (base) =>
        gaussians.map((value) =>
          clamp(
            base + (value - average) * WEIGHT_SWING * amount,
            MIN_WEIGHT,
            MAX_WEIGHT,
          ),
        );

      let low = MIN_WEIGHT;
      let high = MAX_WEIGHT;

      for (let index = 0; index < SOLVER_ITERATIONS; index += 1) {
        const middle = (low + high) / 2;

        const total = weightsFor(middle).reduce(
          (sum, weight, charIndex) =>
            sum + widthAt(metrics.widths[charIndex], weight),
          0,
        );

        if (total > metrics.baseWidth) {
          high = middle;
        } else {
          low = middle;
        }
      }

      return {
        weights: weightsFor((low + high) / 2),
        gaussians,
      };
    };

    const apply = () => {
      const result = solve(pointerX, pointerY, clamp(intensity, 0, 1));

      if (!result) {
        return;
      }

      result.weights.forEach((weight, index) => {
        const node = nodes[index];

        if (!node) {
          return;
        }

        const nextWeight = weight.toFixed(1);
        const nextAmp = `${(MIN_WAVE_AMP_EM + MAX_WAVE_AMP_DELTA_EM * result.gaussians[index] * intensity).toFixed(4)}em`;

        if (lastWeights[index] !== nextWeight) {
          lastWeights[index] = nextWeight;
          node.style.setProperty("--wght", nextWeight);
        }

        if (lastAmps[index] !== nextAmp) {
          lastAmps[index] = nextAmp;
          node.style.setProperty("--wave-amp", nextAmp);
        }
      });
    };

    const reset = () => {
      root.classList.remove("is-waving");

      const baseWeight = String(BASE_WEIGHT);
      const baseAmp = `${MIN_WAVE_AMP_EM}em`;

      nodes.forEach((node, index) => {
        if (lastWeights[index] !== baseWeight) {
          lastWeights[index] = baseWeight;
          node.style.setProperty("--wght", baseWeight);
        }

        if (lastAmps[index] !== baseAmp) {
          lastAmps[index] = baseAmp;
          node.style.setProperty("--wave-amp", baseAmp);
        }
      });
    };

    const tick = () => {
      frame = 0;

      if (!metrics.widths.length) {
        measure();
      }

      intensity += (targetIntensity - intensity) * INTENSITY_LERP;
      pointerX += (targetX - pointerX) * POINTER_LERP;
      pointerY += (targetY - pointerY) * POINTER_LERP;

      if (Math.abs(targetIntensity - intensity) < INTENSITY_EPSILON) {
        intensity = targetIntensity;
      }

      if (Math.abs(targetX - pointerX) < POINTER_EPSILON) {
        pointerX = targetX;
      }

      if (Math.abs(targetY - pointerY) < POINTER_EPSILON) {
        pointerY = targetY;
      }

      apply();

      const stillMoving =
        Math.abs(targetIntensity - intensity) > INTENSITY_EPSILON ||
        Math.abs(targetX - pointerX) > POINTER_EPSILON ||
        Math.abs(targetY - pointerY) > POINTER_EPSILON;

      if (stillMoving) {
        frame = window.requestAnimationFrame(tick);
      } else if (intensity === 0) {
        reset();
      }
    };

    const start = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    const updatePointer = (event) => {
      if (!cachedRect) {
        cachedRect = root.getBoundingClientRect();
      }

      if (!cachedRect.width) {
        return;
      }

      targetX = clamp(
        (event.clientX - cachedRect.left) / cachedRect.width,
        0,
        1,
      );
      targetY = (event.clientY - cachedRect.top) / cachedRect.width;
    };

    const handleEnter = (event) => {
      window.clearTimeout(settleTimer);
      cachedRect = root.getBoundingClientRect();
      root.classList.add("is-waving");
      targetIntensity = 1;
      updatePointer(event);
      start();
    };

    const handleMove = (event) => {
      window.clearTimeout(settleTimer);

      if (!root.classList.contains("is-waving")) {
        root.classList.add("is-waving");
      }

      targetIntensity = 1;
      updatePointer(event);
      start();
    };

    const handleLeave = () => {
      targetIntensity = 0;
      start();
      window.clearTimeout(settleTimer);

      settleTimer = window.setTimeout(() => {
        if (targetIntensity === 0) {
          reset();
        }
      }, SETTLE_TIMEOUT_MS);
    };

    const remeasure = () => {
      if (disposed) {
        return;
      }

      measure();

      if (targetIntensity > 0) {
        start();
      }
    };

    const handleScroll = () => {
      cachedRect = null;
    };

    const handleResize = () => {
      cachedRect = null;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(remeasure, RESIZE_DEBOUNCE_MS);
    };

    const measureWhenSettled = () => {
      remeasure();

      const pending = (root.getAnimations?.({ subtree: true }) ?? []).filter(
        (animation) => {
          const timing = animation.effect?.getComputedTiming();

          return timing && Number.isFinite(timing.endTime);
        },
      );

      if (!pending.length) {
        return;
      }

      Promise.allSettled(pending.map((animation) => animation.finished)).then(
        remeasure,
      );
    };

    root.addEventListener("pointerenter", handleEnter);
    root.addEventListener("pointermove", handleMove);
    root.addEventListener("pointerleave", handleLeave);
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.fonts?.ready.then(measureWhenSettled);

    return () => {
      disposed = true;
      root.removeEventListener("pointerenter", handleEnter);
      root.removeEventListener("pointermove", handleMove);
      root.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      window.clearTimeout(settleTimer);
    };
  }, []);

  return (
    <span
      ref={rootRef}
      className={[
        "group flex w-fit flex-col whitespace-nowrap select-none",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-hidden="true"
    >
      {lineEntries.map(({ line, lineStart }, lineIndex) => (
        <span
          key={`${line}-${lineIndex}`}
          className={["block", lineClassName].filter(Boolean).join(" ")}
          style={{ "--line-index": lineIndex }}
        >
          {Array.from(line).map((character, index) => {
            const globalIndex = lineStart + index;

            return (
              <span
                key={`${character}-${index}`}
                data-cursor-char=""
                className={[
                  "inline-block origin-[50%_75%] transition-transform duration-450 ease-brand will-change-transform [font-variation-settings:'wght'_var(--wght,500)] group-[.is-waving]:wave-cycle motion-reduce:transition-none",
                  character === "." ? "text-accent" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{
                  "--wave-delay": `${(globalIndex + offset) * LINE_WAVE_DELAY_STEP_S}s`,
                }}
              >
                {character === " " ? "\u00a0" : character}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
};

export default CursorWord;
