
import type { ListItem } from "@/types/list";

const categories = [
  "Technology",
  "Programming",
  "Gaming",
  "Design",
  "Science",
];

const descriptions = [
  "Learn more about modern technologies and development.",
  "Discover useful programming tips and techniques.",
  "Explore new ideas and interesting projects.",
  "A detailed overview of the latest industry trends.",
  "Everything you need to know about this topic.",
];

export function generateData(count: number): ListItem[] {
  return Array.from({ length: count }, (_, index) => {
    const category = categories[index % categories.length]
    const description = descriptions[index % descriptions.length]

    return {
      id: `item-${index + 1}`,
      title: `${category} — Article #${index + 1}`,
      description: index % 3 === 0 ? `${description} ${description}`: description,
      category,
      createdAt: new Date(Date.now() - index * 60000).toISOString(),
    }
  });
}
