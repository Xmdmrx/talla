import { getDict } from "@/lib/i18n";

type PolicyData = { titleAr: string; titleEn: string; bodyAr: string[]; bodyEn: string[] };

const POLICIES: Record<string, PolicyData> = {
  shipping: {
    titleAr: "سياسة الشحن",
    titleEn: "Shipping Policy",
    bodyAr: [
      "نوصل لجميع محافظات مصر خلال ٢ إلى ٥ أيام عمل من تأكيد الطلب.",
      "الشحن مجاني للطلبات التي تتجاوز ١٥٠٠ جنيه، وتُحسب مصاريف الشحن حسب المحافظة عند إتمام الطلب.",
      "يتم التواصل معك عبر واتساب أو الهاتف لتأكيد الطلب قبل الشحن.",
    ],
    bodyEn: [
      "We deliver to all Egyptian governorates within 2–5 business days of order confirmation.",
      "Shipping is free for orders above EGP 1,500; fees are calculated by governorate at checkout.",
      "We will contact you via WhatsApp or phone to confirm your order before shipping.",
    ],
  },
  returns: {
    titleAr: "الاستبدال والإرجاع",
    titleEn: "Returns & Exchanges",
    bodyAr: [
      "يمكنك طلب الاستبدال أو الإرجاع خلال ١٤ يومًا من الاستلام.",
      "يجب أن تكون القطعة بحالتها الأصلية مع التاغات ولم تُستخدم أو تُغسل.",
      "لبدء الطلب تواصلي معنا عبر واتساب برقم الطلب وسيتم ترتيب بقية الخطوات.",
    ],
    bodyEn: [
      "Return or exchange requests can be made within 14 days of delivery.",
      "Items must be in original condition with tags attached, unworn and unwashed.",
      "To start a request, contact us on WhatsApp with your order number and we will arrange the rest.",
    ],
  },
  privacy: {
    titleAr: "سياسة الخصوصية",
    titleEn: "Privacy Policy",
    bodyAr: [
      "نستخدم بياناتك (الاسم ورقم الهاتف والعنوان) فقط لتنفيذ طلبك والتواصل بخصوصه.",
      "لا نشارك بياناتك مع أي طرف ثالث بغرض التسويق، ولا نحتفظ بأي بيانات بنكية — الدفع حاليًا تجريبي بالكامل.",
      "يمكنك طلب حذف بياناتك في أي وقت بالتواصل معنا.",
    ],
    bodyEn: [
      "We use your data (name, phone, address) only to fulfil and communicate about your order.",
      "We never share your data with third parties for marketing and store no banking data — payments are fully simulated.",
      "You may request deletion of your data at any time by contacting us.",
    ],
  },
  terms: {
    titleAr: "الشروط والأحكام",
    titleEn: "Terms & Conditions",
    bodyAr: [
      "بإتمام الطلب فإنك توافقين على تقديم بيانات توصيل صحيحة ومكتملة.",
      "الأسعار بالجنيه المصري وتشمل جميع الضرائب المطبقة.",
      "هذا الموقع يعمل حاليًا في وضع تجريبي: جميع عمليات الدفع الإلكتروني محاكاة ولا تُحصّل أي مبالغ فعلية عبر البوابات الإلكترونية؛ الدفع عند الاستلام متاح.",
    ],
    bodyEn: [
      "By placing an order you agree to provide accurate and complete delivery information.",
      "All prices are in Egyptian Pounds and include applicable taxes.",
      "This site currently runs in demo mode: all online payments are simulated and no real amounts are collected electronically; cash on delivery is available.",
    ],
  },
};

export default function PolicyView({ type, locale }: { type: string; locale: string }) {
  const policy = POLICIES[type];
  if (!policy) throw new Error("Unknown policy: " + type);
  const isAr = locale === "ar";
  const body = isAr ? policy.bodyAr : policy.bodyEn;

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-3xl text-burgundy">{isAr ? policy.titleAr : policy.titleEn}</h1>
      <div className="mt-8 space-y-5">
        {body.map((p, i) => (
          <p key={i} className="text-sm leading-9 text-charcoal/75">{p}</p>
        ))}
      </div>
    </div>
  );
}
