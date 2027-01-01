import type { NextConfig } from "next";

console.log(process.env.NODE_ENV);

const nextConfig: NextConfig = {
  // htmlLimitedBots: /.*/,
  /* config options here */
  allowedDevOrigins: ["172.16.16.132:3000"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatar.iran.liara.run",
        port: "",
        pathname: "/public/**",
      },
      {
        protocol: "https",
        hostname: "dl.dropboxusercontent.com",
        port: "",
        pathname: "/scl/**",
      },
      {
        protocol: "https",
        hostname: "**.cdninstagram.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**.fbcdn.net",
        port: "",
        pathname: "/**",
      },
    ],
    dangerouslyAllowSVG: true,
    // unoptimized: true,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  // ✅ HEADERS (moved here)
  // async headers() {
  //   return [
  //     {
  //       source: "/:all*(svg|webp|avif|gif|ico|woff|woff2|ttf|otf|js|css)",
  //       headers: [
  //         {
  //           key: "Cache-Control",
  //           value: "public, max-age=31536000, immutable",
  //         },
  //       ],
  //     },
  //   ];
  // },
  async redirects() {
    return [
      // ================================== Case studies ============================================
      {
        source: "/case-study-v3/:path*",
        destination: "/case-studies/:path*",
        permanent: true,
      },
      // Not part of the new case studies.
      {
        source: "/:section(case-study|case-studies)/the-garden-concept/:variant*",
        destination: "/case-studies",
        permanent: true,
      },
      // Design variants of the previous case study pages.
      {
        source: "/case-study/:company/:variant(v2|v3)",
        destination: "/case-studies/:company",
        permanent: true,
      },
      {
        source: "/case-study/:path*",
        destination: "/case-studies/:path*",
        permanent: true,
      },
      // ===============================================================================================
      {
        source: "/performance-marketing",
        destination: "/performance-marketing-agency-dubai",
        permanent: true,
      },
      {
        source: "/seo",
        destination: "/seo-agency-dubai",
        permanent: true,
      },
      {
        source: "/social-media",
        destination: "/social-media-marketing-agency-dubai",
        permanent: true,
      },
      {
        source: "/branding-creative",
        destination: "/branding-content-production-agency-dubai",
        permanent: true,
      },
      {
        source: "/marketing-intelligence",
        destination: "/ai-data-intelligence-agency-dubai",
        permanent: true,
      },
      {
        source: "/portfolio/telal",
        destination: "/portfolio",
        permanent: true,
      },
      {
        source: "/portfolio/qieco",
        destination: "/portfolio/qiecosmart",
        permanent: true,
      },
      {
        source: "/portfolio/icatch-graphics",
        destination: "/portfolio/icatch",
        permanent: true,
      },
      // {
      //   source: "/social-media-marketing-agency-dubai",
      //   destination: "/social-media-agency-dubai",
      //   permanent: true,
      // },
      // {
      //   source: "/contact-us",
      //   destination: "/lets-talk",
      //   permanent: true,
      // },
      // {
      //   source: "/web-design-development",
      //   destination: "/web-design-and-development",
      //   permanent: true,
      // },
      {
        source: "/portfolio/ayka-property-&-facility-management",
        destination: "/portfolio/ayka-property-and-facility-management",
        permanent: true,
      },
      {
        source: "/portfolio/telal-engineering-&-contracting",
        destination: "/portfolio",
        permanent: true,
      },
      {
        source: "/lets-talk",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/branding",
        destination: "/branding-agency-dubai",
        permanent: true,
      },

      // ================================== Industries ==============================================
      {
        source: "/industry",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/industry/ecommerce",
        destination: "/industries/lifestyle-retail-digital-marketing",
        permanent: true,
      },
      {
        source: "/industry/ecommerce-digital-marketing",
        destination: "/industries/lifestyle-retail-digital-marketing",
        permanent: true,
      },
      {
        source: "/industry/construction",
        destination: "/industries/construction-digital-marketing",
        permanent: true,
      },
      {
        source: "/industry/b2b",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/industry/digital-marketing-services",
        destination: "/digital-marketing-services-dubai",
        permanent: true,
      },
      {
        source: "/industry/b2b-digital-marketing-services",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/industry/digital-marketing-agency-for-hospitality",
        destination: "/industries",
        permanent: true,
      },
      // ===============================================================================================
      {
        source:
          "/blogs/poor-sales-try-our-website-redesign-services-for-results",
        destination: "/blogs",
        permanent: true,
      },
      {
        source:
          "/blogs/the-b2b-marketing-trends-to-follow-in-2024-to-overcome-your-b2b-challenges",
        destination: "/blogs",
        permanent: true,
      },
      {
        source:
          "/blogs/social-media-showdown-instagram-threads-vs-twitters-identity-crisis",
        destination: "/blogs",
        permanent: true,
      },
      {
        source: "/digital-marketing",
        destination: "/digital-marketing-services-dubai",
        permanent: true,
      },
      {
        source: "/digital-development",
        destination: "/web-design-development-agency-dubai",
        permanent: true,
      },
      {
        source: "/content-and-branding",
        destination: "/branding-content-production-agency-dubai",
        permanent: true,
      },
      {
        source: "/blogs/digital-marketing-services",
        destination: "/digital-marketing-services-dubai",
        permanent: true,
      },
      {
        source: "/instagram-marketing-dubai",
        destination: "/social-media-marketing-dubai",
        permanent: true,
      },
      {
        source: "/google-business-profile-dubai",
        destination: "/local-seo-services-dubai",
        permanent: true,
      },
      {
        source: "/generative-engine-optimization",
        destination: "/generative-engine-optimization-dubai",
        permanent: true,
      },
      {
        source: "/marketing-strategy-consulting",
        destination: "/marketing-automation-agency-dubai",
        permanent: true,
      },
      {
        source: "/web-development-agency-dubai",
        destination: "/web-design-development-agency-dubai",
        permanent: true,
      },
      {
        source: "/web-app-dev-agency",
        destination: "/web-app-development-agency-dubai",
        permanent: true,
      },
      {
        source: "/e-commerce-web-development-company",
        destination: "/e-commerce-web-development-company-dubai",
        permanent: true,
      },
      {
        source: "/web-design-agency-dubai",
        destination: "/web-design-development-agency-dubai",
        permanent: true,
      },
      // =================================== Service Pillar =============================================================================

      {
        source: "/digital-marketing-services",
        destination: "/digital-marketing-services-dubai",
        permanent: true,
      },
      {
        source: "/web-design-and-development",
        destination: "/web-design-development-agency-dubai", //updated
        permanent: true,
      },
      {
        source: "/web-design-and-development-agency",
        destination: "/web-design-development-agency-dubai", //updated
        permanent: true,
      },
      {
        source: "/creative-agency-dubai",
        destination: "/branding-content-production-agency-dubai", //updated
        permanent: true,
      },
      {
        source: "/marketing-intelligence-agency-dubai",
        destination: "/ai-data-intelligence-agency-dubai",
        permanent: true,
      },
      // =================================== Sub Services =============================================================================
      {
        source: "/ecommerce-seo-dubai",
        destination: "/ecommerce-seo-services-dubai",
        permanent: true,
      },
      {
        source: "/influencer-marketing-agency",
        destination: "/influencer-marketing-agency-dubai",
        permanent: true,
      },
      {
        source: "/local-seo-agency-dubai",
        destination: "/local-seo-services-dubai",
        permanent: true,
      },
      {
        source: "/social-media-management-services",
        destination: "/social-media-management-agency",
        permanent: true,
      },
      {
        source: "/branding-agency-dubai",
        destination: "/branding-and-positioning-agency-dubai",
        permanent: true,
      },
      {
        source: "/graphic-design-agency-dubai",
        destination: "/branding-content-production-agency-dubai",
        permanent: true,
      },
      {
        source: "/digital-marketing-service-kuwait",
        destination: "/digital-marketing-services-dubai",
        permanent: true,
      },
      {
        source: "/engineering-and-infrastructure",
        destination: "/industries/engineering-infrastructure-digital-marketing",
        permanent: true,
      },
      {
        source: "/free-digital-marketing-audit",
        destination: "/",
        permanent: true,
      },
      {
        source: "/logo-design-agency-dubai",
        destination: "/branding-and-positioning-agency-dubai",
        permanent: true,
      },
      {
        source: "/industries/b2b-digital-marketing-services",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/industries/construction",
        destination: "/industries/construction-digital-marketing",
        permanent: true,
      },
      {
        source: "/industries/digital-marketing-agency-for-hospitality",
        destination: "/industries/",
        permanent: true,
      },
      {
        source: "/industries/ecommerce-digital-marketing",
        destination: "/industries/lifestyle-retail-digital-marketing",
        permanent: true,
      },
      {
        source: "/industries/education",
        destination: "/industries/education-digital-marketing",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
