import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ParallelLearn — Visual Roadmaps, Study Plans & Quizzes",
    short_name: "ParallelLearn",
    description:
      "Free platform for students, working professionals, and career returners. Interactive roadmaps, 7-day study plans, AI Tutor, projects, certifications, and proof portfolios.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#4f46e5",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
