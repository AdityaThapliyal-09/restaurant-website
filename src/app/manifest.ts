import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AURUM | Michelin-Starred Fine Dining",
    short_name: "AURUM",
    description: "Experience extraordinary fine dining at AURUM, a Michelin-starred restaurant in Manhattan.",
    start_url: "/",
    display: "standalone",
    background_color: "#090909",
    theme_color: "#090909",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
