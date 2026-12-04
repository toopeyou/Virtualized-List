"use client";
import { memo, useEffect, useRef } from "react";
import type { ListItem } from "@/types/list";
type Props = {
  item: ListItem;
  onHeightChange: (id: string, height: number) => void;
  active: boolean;
  onActivate: () => void;

};  

function VirtualItem({item, onHeightChange, active, onActivate,}: Props) {
  const elementRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    const measure = () => {
      onHeightChange(item.id,
        element.getBoundingClientRect().height
      );
    };

    measure();

    const observer = new ResizeObserver(measure);

    observer.observe(element);

    return () => observer.disconnect();
  }, [item.id, onHeightChange]);

  return (
    <article  id={`option-${item.id}`}
      role="option"
      onClick={onActivate}
      aria-selected={active}
      className={`border rounded-lg p-4 bg-white min-h-[100px] transition-colors ${
        active ? "border-blue-500 bg-blue-50" : ""
      }`}>
      <div className={`border rounded-lg p-4 bg-white min-h-[100px] transition-colors ${ active ? "border-blue-500 bg-blue-50" : ""}`}>
        <div className="flex justify-between items-center gap-3">
          <h3 className="font-semibold text-gray-900">{item.title}</h3>
          <span className="text-xs text-blue-600 shrink-0">{item.category}
          </span>
        </div>

        <p className="text-sm text-gray-500 mt-2">
          {item.description}
        </p>

        <span className="text-xs text-gray-400 mt-3 block">
          {new Date(item.createdAt).toLocaleString()}
        </span>
      </div>
    </article>
  );
}

export default memo(VirtualItem);
