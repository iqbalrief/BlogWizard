export type BlogCategory = "Tech" | "Lifestyle" | "Business" | string;

export type BlogDraft = {
  title: string;
  author: string;
  summary: string;
  category: BlogCategory;
  content: string;
};

export type BlogPost = BlogDraft & {
  id: string;
  createdAt: string; // ISO date string
};
