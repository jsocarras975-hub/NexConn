import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin", "/portal", "/owner", "/api", "/cart", "/login", "/register",
          "/forgot-password", "/reset-password", "/verify-email", "/offline",
          "/es/portal", "/es/cart", "/es/login", "/es/register",
          "/es/forgot-password", "/es/reset-password", "/es/verify-email", "/es/offline",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
