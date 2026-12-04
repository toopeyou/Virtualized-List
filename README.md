Virtualized List with Infinite Scrolling

A high-performance virtualized list built from scratch using React, Next.js, and TypeScript.

The application efficiently handles thousands of items by rendering only the visible portion of the list while supporting dynamic item heights and automatic data loading.

No virtualization libraries such as react-window or react-virtualized are used.

Overview

This project demonstrates how virtualization works internally and how to optimize large lists without rendering every item into the DOM.

Key Features
Manual list virtualization (windowing)
Infinite scrolling with automatic pagination
Dynamic item height measurement
Height caching with Map
Binary search for visible item calculation
Keyboard navigation
Search and scroll to a specific item
Loading skeleton placeholders
Performance optimizations using React hooks
Tech Stack
Technology	Purpose
Next.js	Application framework
React	UI components and state management
TypeScript	Static typing
Tailwind CSS	Styling
ResizeObserver	Dynamic item height measurement
IntersectionObserver	Infinite scrolling
requestAnimationFrame	Optimized scroll handling
Architecture

The project separates virtualization, dynamic height measurement, and infinite scrolling into independent custom hooks.

text
src/
├── app/
│   └── page.tsx
├── components/
│   ├── VirtualList.tsx
│   ├── VirtualItem.tsx
│   └── LoadingSkeleton.tsx
├── hooks/
│   ├── useVirtualizer.ts
│   ├── useDynamicHeights.ts
│   └── useInfiniteScroll.ts
├── types/
│   └── list.ts
└── utils/
    └── mock-api.ts

Custom Hooks
Hook	Responsibility
useVirtualizer	Calculates the visible range and scroll offsets
useDynamicHeights	Measures, caches, and tracks item heights
useInfiniteScroll	Observes the loading sentinel and triggers pagination
How It Works
1. Virtualization

Only the visible items and a small overscan range are rendered in the DOM.

The virtualizer uses the current scroll position and cumulative item offsets to determine which items should be displayed.

Binary search is used to find the first and last visible indexes efficiently.

Items are positioned using CSS transforms:

tsx
transform: `translateY(${offsetY}px)`


A spacer element maintains the total scrollable height, allowing the scrollbar to represent the entire dataset rather than only the rendered items.

2. Dynamic Item Heights

Items can have different heights depending on their content.

The useDynamicHeights hook:

Maintains a height cache using Map.
Measures rendered items using ResizeObserver.
Uses an estimated height for unmeasured items.
Recalculates cumulative offsets when item measurements change.

This allows the virtualizer to support variable-height content rather than relying on fixed row heights.

3. Infinite Scrolling

The useInfiniteScroll hook uses the IntersectionObserver API to detect when the loading sentinel approaches the viewport.

When the sentinel becomes visible, the next page is requested.

A loading guard prevents multiple requests from being triggered while a request is already in progress.

4. Keyboard Navigation

The list supports keyboard interaction:

Key	Action
ArrowDown	Move to the next item
ArrowUp	Move to the previous item
Home	Move to the first loaded item
End	Move to the last loaded item
Enter	Select the active item
5. Search and Scroll to Item

Users can enter an item number to navigate directly to a specific item.

If the requested item has not been loaded yet, additional pages are fetched until the target becomes available.

Performance Optimizations

Several techniques help minimize unnecessary rendering and improve scrolling performance:

Virtualization: Reduces the number of DOM nodes.
Binary Search: Efficiently finds the visible item range.
requestAnimationFrame: Batches scroll position updates.
React.memo: Prevents unnecessary item component re-renders.
useMemo: Avoids unnecessary recalculation of visible items.
useCallback: Helps maintain stable callback references.
ResizeObserver: Measures dynamic item heights.
IntersectionObserver: Detects when additional data should be loaded.
Getting Started
Prerequisites
Node.js
npm
Installation

Clone the repository:

bash
git clone <your-repository-url>


Navigate to the project directory:

bash
cd virtualized-list


Install dependencies:

bash
npm install


Start the development server:

bash
npm run dev


Open http://localhost:3000 in your browser.

Learning Objectives

This project was built to explore and practice:

Virtualization and windowing techniques.
Manual implementation of a virtualizer.
Dynamic height measurement and caching.
Binary search with cumulative offsets.
Infinite scrolling and pagination.
React performance optimization.
Browser observer APIs.
Keyboard navigation in virtualized interfaces.
Future Improvements
Improve scroll position stability when dynamic item heights change.
Add more robust keyboard navigation across pagination boundaries.
Implement retry functionality for failed requests.
Add automated tests for virtualization calculations.
Optimize offset recalculation for very large datasets.
License

This project is licensed under the MIT License.