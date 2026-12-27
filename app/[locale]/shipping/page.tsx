import PolicyView from "@/components/PolicyView";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <PolicyView type="shipping" locale={locale} />;
}
