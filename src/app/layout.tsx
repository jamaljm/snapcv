import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import type { Metadata } from "next";
import "./globals.css";
import {
  Roboto,
  Sora,
  Urbanist,
  DM_Sans,
  Manrope,
  Outfit,
  Quattrocento,
} from "next/font/google";
import { headers } from "next/headers";
import { Providers } from "./providers";
import { CommonContextProvider } from "@/Common_context";
import { Toaster } from "@/components/ui/toaster";
import { redirect } from "next/navigation";
import { supabase } from "@/utils/supabase/supabase_service";
import { UserProfile } from "@/lib/type";
import { stripRichText } from "@/components/rich-text";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";

const robotoFont = Roboto({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

const soraFont = Sora({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
});

const urbanistFont = Urbanist({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-urbanist",
});

const DM_SansFont = DM_Sans({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

const ManropeFont = Manrope({
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

const OutfitFont = Outfit({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

const QuattrocentoFont = Quattrocento({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-quattrocento",
});

async function getUser(snapcv: string): Promise<UserProfile | null> {
  try {
    const { data: userData, error: userError } = await supabase
      .from("users")
      .select("resumeJson")
      .eq("userName", snapcv)
      .single();

    if (userError) {
      redirect("https://snapcv.me");
    }
    const user: any = {
      meta: {
        userName: userData.resumeJson.meta.userName,
      },
      basics: {
        name: userData.resumeJson.basics.name,
        about: userData.resumeJson.basics.about,
        avatarUrl: userData.resumeJson.basics.avatarUrl,
      },
    };

    return user;
  } catch (error) {
    console.error("An error occurred while fetching the shop details:", error);
    return null; // Return null if there's an error in the fetch process
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const userName = headersList.get("x-forwarded-host")?.split(".")[0] ?? "";
  const isDev = userName?.includes("localhost");
  if (userName === "www" || isDev) {
    return {
      metadataBase: new URL("https://snapcv.me"),
      title: "SnapCV - Create Stunning Portfolios and CVs that Get You Hired",
      description:
        "SnapCV is your ultimate tool to instantly transform your resume into a beautiful, shareable portfolio. Ideal for job seekers, professionals, and students. Share your professional journey across DMs and social media with customizable templates designed to impress.",
      openGraph: {
        title: "SnapCV - Create Stunning Portfolios and CVs that Get You Hired",
        description:
          "Instantly create and share stunning portfolios and CVs with SnapCV. Effortlessly convert your resume into a professional portfolio that stands out. Perfect for job seekers, professionals, and students.",
        url: "https://snapcv.me",
        siteName: "SnapCV",
        locale: "en_US",
        type: "website",
        images: "/logo_icon.png",
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
      twitter: {
        title: "SnapCV - Create Stunning Portfolios and CVs Instantly",
        card: "summary_large_image",
      },
      verification: {
        google: "",
        yandex: "",
      },
      keywords: [
        "CV creator",
        "online portfolio maker",
        "instant CV creator",
        "portfolio templates",
        "share CV online",
        "DM CV sharing",
        "social media portfolio",
        "professional portfolio",
        "job seekers portfolio",
        "student CV builder",
        "customizable CV templates",
        "beautiful CV designs",
        "resume to portfolio",
        "digital portfolio",
        "impress employers",
        "easy CV creation",
        "stunning CV designs",
        "online CV tool",
        "get hired faster",
        "CV for LinkedIn",
        "social media resume",
        "free CV builder",
      ],
    };
  }
  const user: UserProfile | null = await getUser(userName || "");
  if (!user) {
    return {
      metadataBase: new URL("https://snapcv.me"),
      title: "SnapCV - Create Stunning Portfolios and CVs that Get You Hired",
      description:
        "SnapCV is your ultimate tool to instantly transform your resume into a beautiful, shareable portfolio. Ideal for job seekers, professionals, and students. Share your professional journey across DMs and social media with customizable templates designed to impress.",
      openGraph: {
        title: "SnapCV - Create Stunning Portfolios and CVs that Get You Hired",
        description:
          "Instantly create and share stunning portfolios and CVs with SnapCV. Effortlessly convert your resume into a professional portfolio that stands out. Perfect for job seekers, professionals, and students.",
        url: "https://snapcv.me",
        siteName: "SnapCV",
        locale: "en_US",
        type: "website",
        images: "/logo_icon.png",
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
      twitter: {
        title: "SnapCV - Create Stunning Portfolios and CVs Instantly",
        card: "summary_large_image",
      },
      verification: {
        google: "",
        yandex: "",
      },
      keywords: [
        "CV creator",
        "online portfolio maker",
        "instant CV creator",
        "portfolio templates",
        "share CV online",
        "DM CV sharing",
        "social media portfolio",
        "professional portfolio",
        "job seekers portfolio",
        "student CV builder",
        "customizable CV templates",
        "beautiful CV designs",
        "resume to portfolio",
        "digital portfolio",
        "impress employers",
        "easy CV creation",
        "stunning CV designs",
        "online CV tool",
        "get hired faster",
        "CV for LinkedIn",
        "social media resume",
        "free CV builder",
      ],
    };
  }

  const ogImage = `https://${user.meta.userName}.snapcv.me/api/og?name=${encodeURIComponent(
    user.basics.name || ""
  )}&label=${encodeURIComponent(
    user.basics.label || ""
  )}&avatar=${encodeURIComponent(
    user.basics.avatarUrl || ""
  )}&user=${encodeURIComponent(user.meta.userName || "")}&open=${
    user.meta.openToWork ? 1 : 0
  }`;

  // Only index portfolios with real content — thin/empty pages hurt domain
  // quality (and risk a UGC-spam signal).
  const hasContent = Boolean(
    user.basics?.name?.trim() &&
      (user.basics?.about?.trim() ||
        user.work?.some((w: any) => w?.name?.trim()) ||
        user.projects?.projects?.some((p: any) => p?.title?.trim()) ||
        user.education?.some((e: any) => e?.institution?.trim()))
  );

  const canonical = `https://${user.meta.userName}.snapcv.me`;
  // Title carries name + role so the SERP snippet reads as a real person, which
  // helps the page rank for the owner's name (middot, not an em dash).
  const displayTitle = user.basics.label
    ? `${user.basics.name} · ${user.basics.label}`
    : user.basics.name;
  const displayDesc =
    stripRichText(user.basics.about?.trim() ?? "") ||
    `${user.basics.name}${
      user.basics.label ? `, ${user.basics.label}` : ""
    }. Portfolio and resume, hosted on SnapCV.`;

  return {
    metadataBase: new URL(canonical),
    title: displayTitle,
    description: displayDesc,
    alternates: { canonical },
    openGraph: {
      title: displayTitle,
      description: displayDesc,
      url: canonical,
      siteName: `${user.meta.userName}`,
      locale: "en_US",
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    robots: {
      index: hasContent,
      follow: true,
      googleBot: {
        index: hasContent,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    twitter: {
      title: displayTitle,
      description: displayDesc,
      card: "summary_large_image",
      images: [ogImage],
    },
    verification: {
      google: "",
      yandex: "",
    },
    keywords: [
      `${user.basics.name} portfolio`,
      `${user.meta.userName} CV`,
      `${user.meta.userName} profile`,
      `${user.meta.userName} online resume`,
      "personal portfolio",
      "online profile",
      "digital portfolio",
      ...(user.skills?.map((skill) => skill.name) || []),
      ...(user.work?.map((job) => job.position) || []),
      ...(user.education?.map((edu) => edu.area) || []),
    ],
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVariables = ` ${robotoFont.variable} ${soraFont.variable} ${urbanistFont.variable} ${DM_SansFont.variable} ${ManropeFont.variable} ${OutfitFont.variable} ${QuattrocentoFont.variable}`;
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body className="font-dmSans">
        <GoogleAnalytics gaId="G-3VBBZ01RDS" />{" "}
        <GoogleTagManager gtmId="GTM-P92GBK9P" />
        <CommonContextProvider>
          <ThemeProvider attribute="class" defaultTheme="light">
            <TooltipProvider delayDuration={0}>
              <Providers>
                {children} <Analytics />
              </Providers>
              <Toaster />
            </TooltipProvider>
          </ThemeProvider>
        </CommonContextProvider>
      </body>
    </html>
  );
}
