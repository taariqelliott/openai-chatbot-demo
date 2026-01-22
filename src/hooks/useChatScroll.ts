import { useEffect, useRef, type RefObject } from "react";

export default function useChatScroll<T>(
  dependency: T
): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = ref.current.scrollHeight;
    }
  }, [dependency]);
  return ref;
}
