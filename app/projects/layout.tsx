import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects Archive",
  description:
    "Explore 8 production builds by Abdul-Muhmeen Adeyeri (dark.): WestBridge News, Slotly SaaS, CodeSense AI, JollofPlus, and full-stack client systems.",
  alternates: {
    canonical: "https://hafidhdark.xyz/projects",
  },
  openGraph: {
    title: "Projects Archive | dark. — Abdul-Muhmeen Adeyeri",
    description:
      "Explore 8 production builds by Abdul-Muhmeen Adeyeri (dark.): WestBridge News, Slotly SaaS, CodeSense AI, JollofPlus, and full-stack client systems.",
    url: "https://hafidhdark.xyz/projects",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects Archive | dark. — Abdul-Muhmeen Adeyeri",
    description:
      "Explore 8 production builds by Abdul-Muhmeen Adeyeri (dark.): WestBridge News, Slotly SaaS, CodeSense AI, JollofPlus, and full-stack client systems.",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
