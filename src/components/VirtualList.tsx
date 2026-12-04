
"use client";
import LoadingSkeleton from "./LoadingSkeleton";
import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { useVirtualizer } from "@/hooks/useVirtualizer";
import { useDynamicHeights } from "@/hooks/useDynamicHeights";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import VirtualItem from "./VirtualItem";
import { ListItem } from "@/types/list";

type Props = {
  items: ListItem[]
  hasMore: boolean
  loading: boolean
  total: number;
  onLoadMore: () => void;
};

const CONTAINER_HEIGHT = 600;
export default function VirtualList({items,hasMore,loading,onLoadMore,total}: Props) {
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const {offsets,totalHeight, updateHeight, heightCache,} = useDynamicHeights(items, 120);
  const {startIndex,endIndex, offsetY, handleScroll, scrollToIndex,  } = useVirtualizer({
    offsets,
    totalHeight,
    containerHeight: CONTAINER_HEIGHT,
    overscan: 5,
  });
  
  const containerRef = useRef<HTMLDivElement>(null)
  const visibleItems = useMemo( () => items.slice(startIndex, endIndex),[items, startIndex, endIndex])
  const sentinelRef = useInfiniteScroll({hasMore,loading,onLoadMore,});
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const [requestedIndex, setRequestedIndex] = useState<number | null>(null);

  const scrollToVisible = useCallback(
    (index: number) => {
      requestAnimationFrame(() => {
        const container = containerRef.current;
        const item = items[index];

        if (!container || !item) return;

        const element = document.getElementById(`option-${item.id}`);
        if (!element) return;

        const containerRect = container.getBoundingClientRect();
        const itemRect = element.getBoundingClientRect();

        const visibleTop = containerRect.top + headerHeight;
        const visibleBottom = containerRect.bottom;

        if (itemRect.bottom > visibleBottom) {
          container.scrollTop += itemRect.bottom - visibleBottom;
        } else if (itemRect.top < visibleTop) {
          container.scrollTop -= visibleTop - itemRect.top;
        }
      });
    },
    [items, headerHeight]
  );
  useEffect(() => {
    if (requestedIndex === null) return;

    if (requestedIndex >= items.length) {
      if (hasMore && !loading) {
        onLoadMore();
      }
      return;
    }
    const targetItem = items[requestedIndex];
    const container = containerRef.current;
    if (!targetItem || !container) return;
    setActiveIndex(requestedIndex);
    container.scrollTop = offsets[requestedIndex];
    setRequestedIndex(null);

  }, [requestedIndex,items,hasMore,loading,onLoadMore,offsets,]);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const number = Number(searchValue);
    
    if (!Number.isInteger(number) || number < 1 || number > total) return;
    
    setRequestedIndex(number - 1);
  };
  const handleActivate = (index: number) => {
    setActiveIndex(index);
    containerRef.current?.focus({ preventScroll: true });
  }
  useEffect(() => {
    const header = headerRef.current
    if (!header) return

    const updateHeight = () => {setHeaderHeight(header.getBoundingClientRect().height)
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);

    return () => observer.disconnect();
  }, [])
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (items.length === 0) return;

    let nextIndex = activeIndex;

    switch (event.key) {
      case "ArrowDown":
        nextIndex = Math.min(activeIndex + 1, total - 1);
        break;

      case "ArrowUp":
        nextIndex = Math.max(activeIndex - 1, 0);
        break;

      case "Home":
        nextIndex = 0;
        break;

      case "End":
        nextIndex = items.length - 1;
        break;

      case "Enter":
        console.log("Selected:", items[activeIndex]);
        return;

      default:
        return;
    }

    event.preventDefault();

    setActiveIndex(nextIndex);

    if (
      event.key === "Home" ||
      event.key === "End"
    ) {
      scrollToIndex(nextIndex, containerRef.current!, "auto");
    } else {
      scrollToVisible(nextIndex);
    }
  };

    return (
    <div className="overflow-auto border rounded-lg outline-none border-[5px] border-solid border-red-500 focus:ring-2 focus:ring-blue-500"  
      ref={containerRef}
      aria-label="Virtualized items" aria-activedescendant={ items[activeIndex] ? `option-${items[activeIndex].id}` : undefined}
      tabIndex={0} onKeyDown={handleKeyDown} onScroll={handleScroll} style={{ height: CONTAINER_HEIGHT }}
    >  
      <div   ref={headerRef} className="sticky top-0 p-5 z-20 bg-gray-50  space-y-3 border-b border-black">
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          <span>Loaded: {items.length} / {total}</span>
          <span>Active: #{activeIndex + 1}</span>
          <span>Rendered: {visibleItems.length}</span>
        </div>
        <form onSubmit={handleSearch} className="flex gap-2">
            <input className="w-full max-w-xs text-black border rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter item number..." type="number" min="1" max={total}
              value={searchValue} onChange={(event) => setSearchValue(event.target.value)}
            />
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm disabled:opacity-50"
              type="submit" disabled={!searchValue || total === 0}
            >Go</button>
        </form>
      </div>

      <div style={{height: totalHeight, position: "relative",}}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, transform: `translateY(${offsetY}px)`,}}>
         {visibleItems.map((item, index) => {
            const itemIndex = startIndex + index;

            return (
              <VirtualItem
                key={item.id}
                item={item}
                onHeightChange={updateHeight}
                active={itemIndex === activeIndex}
                onActivate={() => handleActivate(itemIndex)}
              />
            );
          })}
        </div>
      </div>


      {hasMore && (
        <div className="p-3 space-y-3" ref={sentinelRef}>
          {loading ? (
            <>
              <LoadingSkeleton />
              <LoadingSkeleton />
            </>
          ) : (
            <p className="text-center text-sm text-gray-500">Scroll to load more </p>
          )}
        </div>
      )}
    </div>
  );
}
