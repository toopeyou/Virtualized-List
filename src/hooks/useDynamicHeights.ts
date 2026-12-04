"use client";
import { useCallback, useMemo, useRef, useState } from "react"
import type { ListItem } from "@/types/list"

export function useDynamicHeights( items: ListItem[],estimatedHeight = 120) {
  const heightCache = useRef(new Map<string, number>())
  const [version, setVersion] = useState(0);

  const updateHeight = useCallback(
    (id: string, height: number) => {
      const previous = heightCache.current.get(id)
      if (previous !== undefined && Math.abs(previous - height) < 1 )  return;
      heightCache.current.set(id, height);
      setVersion((current) => current + 1)
    },
    []
  );

const offsets = useMemo(() => {
  const result = new Array(items.length + 1);
  result[0] = 0;

  items.forEach((item, index) => {
    const height = heightCache.current.get(item.id) ?? estimatedHeight;
    result[index + 1] = result[index] + height;
  });

  return result;
}, [items, estimatedHeight, version]);

  return { heightCache,
    offsets,
    updateHeight,

    totalHeight: offsets[items.length],
  };
}
