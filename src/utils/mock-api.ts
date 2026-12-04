
import type { ListResponse } from "@/types/list";
import { generateData } from "./generate-data";
const allItems = generateData(10000);

const PAGE_SIZE = 50;
const DELAY = 500;

export async function fetchItems(
  page: number
): Promise<ListResponse> {
  await new Promise((resolve) =>
    setTimeout(resolve, DELAY)
  );

  const start = page * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  const items = allItems.slice(start, end);

  return {
    items,
    nextPage: end < allItems.length ? page + 1 : null,
    total: allItems.length,
  };
}
