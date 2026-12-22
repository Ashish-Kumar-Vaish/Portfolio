import { useEffect, useRef } from "react";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const useDialogA11y = ({
  isOpen,
  containerRef,
  initialFocusRef,
  onClose,
  onKeyDown,
  restoreFocusRef,
  initialFocusDelay = 100,
}) => {
  const onCloseRef = useRef(onClose);
  const onKeyDownRef = useRef(onKeyDown);

  useEffect(() => {
    onCloseRef.current = onClose;
    onKeyDownRef.current = onKeyDown;
  });

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const elementToRestore = restoreFocusRef?.current ?? null;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    const previousOverflow = document.documentElement.style.overflow;
    const previousPadding = document.documentElement.style.paddingRight;

    document.documentElement.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.documentElement.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onCloseRef.current?.();

        return;
      }

      onKeyDownRef.current?.(event);

      if (event.key !== "Tab" || !containerRef.current) {
        return;
      }

      const focusable = Array.from(
        containerRef.current.querySelectorAll(FOCUSABLE_SELECTOR),
      ).filter((element) => element.offsetParent !== null);

      if (!focusable.length) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    const focusTimer = window.setTimeout(
      () => initialFocusRef?.current?.focus(),
      initialFocusDelay,
    );

    return () => {
      document.documentElement.style.overflow = previousOverflow;
      document.documentElement.style.paddingRight = previousPadding;
      document.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
      elementToRestore?.focus?.();
    };
  }, [
    isOpen,
    containerRef,
    initialFocusRef,
    restoreFocusRef,
    initialFocusDelay,
  ]);
};

export default useDialogA11y;
