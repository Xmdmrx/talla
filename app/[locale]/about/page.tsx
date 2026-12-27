import { AboutContent } from "@/components/AboutContent";

export const metadata = { title: "About Us" };

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <AboutContent locale={locale} />;
}
