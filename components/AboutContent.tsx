import { getDict } from "@/lib/i18n";

export async function AboutContent({ locale }: { locale: string }) {
  const d = getDict(locale);
  const isAr = locale === "ar";
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <p className="text-center text-xs tracking-[0.3em] text-gold uppercase">{d.home.brandStoryKicker}</p>
      <h1 className="font-display mt-3 text-center text-4xl text-burgundy">{d.home.brandStoryTitle}</h1>
      <p className="mt-8 text-center text-sm leading-9 text-charcoal/75">{d.home.brandStory}</p>

      <div className="mt-14 grid gap-8 sm:grid-cols-3 text-center">
        {isAr
          ? [
              ["خامات فاخرة", "أقمشة مختارة بعناية من أفضل الموردين."],
              ["قَصّات مدروسة", "تفاصيل تُصمم لتبرز جمال كل امرأة."],
              ["جودة تُلمس", "خياطة وتشطيب بمعايير عالمية."],
            ]
          : [
              ["Premium Fabrics", "Carefully selected from the finest suppliers."],
              ["Considered Cuts", "Details designed to flatter every woman."],
              ["Tangible Quality", "Stitching and finishing at global standards."],
            ].map(([t, s]) => (
              <div key={t}>
                <h3 className="font-display text-lg text-burgundy">{t}</h3>
                <p className="mt-2 text-xs leading-6 text-charcoal/60">{s}</p>
              </div>
            ))}
      </div>
    </div>
  );
}
