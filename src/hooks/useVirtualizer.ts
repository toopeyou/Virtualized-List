
"use client";

import {useCallback,useEffect,useRef,useState,} from "react";

type VirtualizerOptions = {
  offsets: number[];
  totalHeight: number;
  containerHeight: number;
  overscan?: number;
};

function findIndex(
  offsets: number[],
  position: number
): number {
  let left = 0;
  let right = offsets.length - 1;

  while (left < right) {
    const middle = Math.floor((left + right) / 2);

    if (offsets[middle + 1] <= position) {
      left = middle + 1;
    } else {
      right = middle;
    }
  }

  return Math.min(left, offsets.length - 2);
}

export function useVirtualizer({
  offsets,
  totalHeight,
  containerHeight,
  overscan = 5,
}: VirtualizerOptions) {
  const [scrollTop, setScrollTop] = useState(0);
  const frameRef = useRef<number | null>(null);

  const handleScroll = useCallback(
    (event: React.UIEvent<HTMLDivElement>) => {
      const position = event.currentTarget.scrollTop;

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }

      frameRef.current = requestAnimationFrame(() => {
        setScrollTop(position);
        frameRef.current = null;
      });
    },
    []
  );

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const totalItems = offsets.length - 1;

  const firstVisible = totalItems
    ? findIndex(offsets, scrollTop)
    : 0;

  const lastVisible = totalItems
    ? findIndex(offsets, scrollTop + containerHeight)
    : 0;

  const startIndex = Math.max(
    0,
    firstVisible - overscan
  );

  const endIndex = Math.min(
    totalItems,
    lastVisible + overscan + 1
  );

  const offsetY = offsets[startIndex] ?? 0;


  const scrollToIndex = useCallback(
    (
      index: number,
      container: HTMLDivElement,
      behavior: ScrollBehavior = "smooth"
    ) => {
      if (index < 0 || index >= totalItems) return;

      container.scrollTo({
        top: offsets[index],
        behavior,
      });
    },
    [offsets, totalItems]
  );


  return {
    startIndex,
    endIndex,
    offsetY,
    totalHeight,
    handleScroll,
    scrollToIndex,
  };
  }
