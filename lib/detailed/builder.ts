import type { RoadmapCategory, RoadmapItem } from "@/types/learningHub";

/** Compact tuple shape: [title, description, hours, subTopics, isOptional?] */
export type CompactNode = [
  title: string,
  description: string,
  hours: string,
  subTopics: string[],
  recommended?: boolean
];

export type CompactSection = {
  title: string;
  nodes: CompactNode[];
};

export function defineRoadmap(
  slug: string,
  title: string,
  category: RoadmapCategory,
  shortDescription: string,
  estimatedWeeks: string,
  sections: CompactSection[],
  badge?: string
): RoadmapItem {
  return {
    slug,
    title,
    category,
    shortDescription,
    estimatedWeeks,
    badge,
    sections: sections.map((sec, sIdx) => ({
      id: `${slug}-s${sIdx + 1}`,
      title: `${sIdx + 1}. ${sec.title}`,
      nodes: sec.nodes.map(([nTitle, desc, hours, subTopics, recommended], nIdx) => ({
        id: `${slug}-n${sIdx + 1}-${nIdx + 1}`,
        title: nTitle,
        description: desc,
        importance: recommended ? "recommended" : "core",
        estimatedHours: hours,
        subTopics,
        resources: [
          {
            title: `Official Docs: ${nTitle}`,
            url: `https://duckduckgo.com/?q=${encodeURIComponent(`${nTitle} ${title} official docs`)}`,
            type: "docs",
          },
          {
            title: `Free Videos: ${nTitle}`,
            url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${nTitle} ${title} tutorial`)}`,
            type: "video",
          },
          {
            title: `Guide Reference (roadmap.sh)`,
            url: `https://roadmap.sh/${slug}`,
            type: "article",
          },
        ],
      })),
    })),
  };
}
