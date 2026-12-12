import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Hissa",
    short_name: "Hissa",
    description: "Split rent, groceries and trips with flatmates and friends. See who owes whom and settle up over UPI.",
    lang: "en-IN",
    dir: "ltr",
    start_url: "/groups",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f6f3ec",
    theme_color: "#f6f3ec",
    categories: ["finance", "productivity"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    screenshots: [
      { src: "/landing/group.jpg", sizes: "780x1688", type: "image/jpeg", form_factor: "narrow", label: "A group with the running balance and expenses" },
      { src: "/landing/balances.jpg", sizes: "780x1688", type: "image/jpeg", form_factor: "narrow", label: "Who owes whom, netted down" },
      { src: "/landing/settle.jpg", sizes: "780x1688", type: "image/jpeg", form_factor: "narrow", label: "Settling up over UPI" },
    ],
    shortcuts: [
      { name: "Groups", url: "/groups", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Activity", url: "/activity", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Summary", url: "/summary", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  }
}
