export type ListItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  createdAt: string;
};

export type ListResponse = {
  items: ListItem[];
  nextPage: number | null;
  total: number;
};
