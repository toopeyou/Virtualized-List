"use client";
import { useEffect, useRef } from "react";

type Options = {
  hasMore: boolean
  loading: boolean
  onLoadMore: () => void;
};

export function useInfiniteScroll({ hasMore,loading,onLoadMore,}: Options) {
  const sentinelRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore || loading) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {onLoadMore()}
      },
      {
      rootMargin: "300px",
        threshold: 0,
      }
    )
    observer.observe(sentinel)
    return () => observer.disconnect();
  }, [hasMore, loading, onLoadMore])
  return sentinelRef;
}
