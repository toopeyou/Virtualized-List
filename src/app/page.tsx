
"use client";
import { useRef } from "react";
import { useCallback, useEffect, useState } from "react";
import { fetchItems } from "@/utils/mock-api";
import type { ListItem } from "@/types/list";
import VirtualList from "@/components/VirtualList";

export default function Home() {
  const [items, setItems] = useState<ListItem[]>([]);
  const [nextPage, setNextPage] = useState<number | null>(0)
  const [loading, setLoading] = useState(false)
  const [total, setTotal] = useState(0)
  const loadingRef = useRef(false)

  const loadMore = useCallback(async () => {
    if (loadingRef.current || nextPage === null) return;
    loadingRef.current = true
    setLoading(true)
    try {
      const data = await fetchItems(nextPage)
      setItems((prev) => [...prev, ...data.items])
      setNextPage(data.nextPage)
      setTotal(data.total)
    } catch (error) {console.error("Failed to load items:", error)
   } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, [nextPage])


  const initialLoadRef = useRef(false)

  useEffect(() => {
    if (initialLoadRef.current) return;
    initialLoadRef.current = true;
    loadMore();
  }, [loadMore]);
  
  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-2">Virtualized List</h1>
      <p className="text-gray-500 mb-6">Infinite scrolling with manual virtualization</p>
      <div className="flex justify-between mb-4 text-sm">
        <span>Loaded: {items.length} / {total || 10000} </span>
        <span> {loading ? "Loading..." : "Ready"}</span>
      </div>

      <VirtualList items={items} hasMore={nextPage !== null} loading={loading} onLoadMore={loadMore} total={total} />
      {!loading && nextPage === null && (
        <p className="text-center text-gray-500 mt-4">All Items loaded</p>
      )}
    </main>
  );
}
