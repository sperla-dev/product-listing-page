export type RichContent = {
  id: string;
  type: "banner";
  afterRow: number;
  eyebrow: string;
  title: string;
  description: string;
};

export const gridContent: RichContent[] = [
  {
    id: "everyday-picks",
    type: "banner",
    afterRow: 2,
    eyebrow: "A little something for you",
    title: "Good finds for everyday life.",
    description: "Discover thoughtful pieces to wear, use, and love.",
  },
];
