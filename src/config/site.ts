import { SiteConfig } from "@/lib/types/site";
import type { Metadata } from "next";

export const siteConfig: SiteConfig = {
  name: "Offline-first account tracking app | Transact",
  author: "Vishal P Auti",
  description: "A simple finance tracking app to monitor your income, and expenses with little effort. Visualize your transactions with beautiful charts! ",
  keywords: [
    "Next.js",
    "React",
    "TailwindCSS",
    "shadcn/ui",
    "Dexie.js",
    "Next15",
    "Personal Finance",
    "Track",
    "Monitor",
    "Activity",
    "Visualization",
    "Analytics",
  ],
  url: {
    base: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    author: "https://www.youtube.com",
  },
  links: {
    github: "https://github.com/Autivishal?tab=overview&from=2025-12-01&to=2025-12-31",
  },
  ogImage: `${process.env.NEXT_PUBLIC_APP_URL}/transact_landing.jpg`,
  navLinks: [
    { href: "/", text: "Home" },
    { href: "/#features", text: "Features" },
    { href: "/#about", text: "About" },
    { href: "/overview", text: "Overview" },
  ]
}

// path links to be excluded from the main navigation
export const appLinks = {
  account: "/account",
}

export const excludePaths = [
  "analysis",
]

export const MetadataConfig: Metadata = {
  metadataBase: new URL(siteConfig.url.base),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [
    {
      name: siteConfig.author,
      url: siteConfig.url.author
    },
  ],
  creator: siteConfig.author,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url.base,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: siteConfig.author,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};