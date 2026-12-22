import { Fragment, useRef } from "react";

const HOVER_DELAY_STEP_S = 0.032;
const WAVE_DELAY_STEP_S = -0.11;

const splitWordsWithOffsets = (text) => {
  const result = [];
  let cursor = 0;

  for (const word of text.split(" ")) {
    const startIndex = cursor;
    cursor += word.length + 1;

    if (word) {
      result.push({ word, startIndex });
    }
  }

  return result;
};

const WavyText = ({
  text = "",
  className = "",
  offset = 0,
  hover = false,
  wave = false,
  ariaHidden = true,
}) => {
  const rootRef = useRef(null);
  const words = splitWordsWithOffsets(text);

  const handlePointerEnter = () => {
    const node = rootRef.current;

    if (!node) {
      return;
    }

    node.classList.remove("is-waving");
    void node.offsetWidth;
    node.classList.add("is-waving");
  };

  const animationClass = wave
    ? "wave-loop will-change-transform"
    : hover
      ? "group-[.is-waving]:wave-pass group-[.is-waving]:will-change-transform"
      : "";

  return (
    <span
      ref={rootRef}
      className={["group inline-block", className].filter(Boolean).join(" ")}
      aria-hidden={ariaHidden ? "true" : undefined}
      onPointerEnter={hover ? handlePointerEnter : undefined}
    >
      {words.map(({ word, startIndex }, wordIndex) => (
        <Fragment key={`${word}-${wordIndex}`}>
          {wordIndex > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((character, characterIndex) => {
              const index = startIndex + characterIndex;

              return (
                <span
                  key={`${character}-${characterIndex}`}
                  className={[
                    "inline-block origin-[50%_75%]",
                    character === "." ? "text-accent" : "",
                    animationClass,
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  style={{
                    "--hover-delay": `${index * HOVER_DELAY_STEP_S}s`,
                    "--wave-delay": `${(index + offset) * WAVE_DELAY_STEP_S}s`,
                  }}
                >
                  {character}
                </span>
              );
            })}
          </span>
        </Fragment>
      ))}
    </span>
  );
};

export default WavyText;
