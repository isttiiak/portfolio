import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep old links working after renames
  async redirects() {
    return [
      { source: "/projects/ihsan", destination: "/projects/bustandeen", permanent: true },
      // The single resume became a Professional + Academic CV pair; keep shared links working
      {
        source: "/istiak-islam-resume.pdf",
        destination: "/istiak-islam-cv-professional.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
