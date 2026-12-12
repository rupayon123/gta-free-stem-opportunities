import { useRef } from "react";
import { Plus, X } from "lucide-react";
import { isAge, MAX_FAMILY_AGES, selectedAges, uniqueAges, withAges } from "@/lib/familyAges";
import { t } from "@/lib/i18n";
import type { Filters, LanguageCode } from "@/lib/types";

// The two choices describe which of the selected ages an activity must accept.
const labels: Record<LanguageCode, [string, string, string, string]> = {
  en: ["Add another age", "All selected ages", "At least one age", "Use years. For 6 months, enter 0.5."],
  fr: ["Ajouter un âge", "Tous les âges choisis", "Au moins un âge", "En années. Pour 6 mois, entrez 0,5."],
  zh: ["添加其他年龄", "符合所有所选年龄", "至少符合一个年龄", "按周岁填写。6 个月请填 0.5。"],
  yue: ["加多個年齡", "符合全部所選年齡", "符合至少一個年齡", "用歲數填寫。6 個月填 0.5。"],
  pa: ["ਹੋਰ ਉਮਰ ਜੋੜੋ", "ਸਾਰੀਆਂ ਚੁਣੀਆਂ ਉਮਰਾਂ", "ਘੱਟੋ-ਘੱਟ ਇੱਕ ਉਮਰ", "ਸਾਲਾਂ ਵਿੱਚ ਲਿਖੋ। 6 ਮਹੀਨਿਆਂ ਲਈ 0.5 ਭਰੋ।"],
  ur: ["ایک اور عمر شامل کریں", "تمام منتخب عمریں", "کم از کم ایک عمر", "سالوں میں لکھیں۔ 6 ماہ کے لیے 0.5 لکھیں۔"],
  ta: ["மற்றொரு வயதைச் சேர்க்கவும்", "தேர்ந்தெடுத்த எல்லா வயதுகளும்", "குறைந்தது ஒரு வயது", "ஆண்டுகளில் எழுதுங்கள். 6 மாதங்களுக்கு 0.5 என எழுதுங்கள்."],
  tl: ["Magdagdag ng edad", "Lahat ng napiling edad", "Kahit isang edad", "Ilagay sa taon. Para sa 6 na buwan, ilagay ang 0.5."],
  es: ["Añadir otra edad", "Todas las edades elegidas", "Al menos una edad", "En años. Para 6 meses, escribe 0,5."],
  ar: ["أضف عمرًا آخر", "كل الأعمار المختارة", "عمر واحد على الأقل", "أدخل العمر بالسنوات. أدخل 0.5 لستة أشهر."],
  fa: ["افزودن سن دیگر", "همهٔ سن‌های انتخابی", "حداقل یک سن", "سن به سال است. برای ۶ ماه، ۰٫۵ را وارد کنید."],
  hi: ["एक और उम्र जोड़ें", "सभी चुनी हुई उम्रें", "कम से कम एक उम्र", "साल में लिखें। 6 महीने के लिए 0.5 डालें।"],
  pt: ["Adicionar outra idade", "Todas as idades escolhidas", "Pelo menos uma idade", "Em anos. Para 6 meses, digite 0,5."],
  gu: ["બીજી ઉંમર ઉમેરો", "પસંદ કરેલી બધી ઉંમર", "ઓછામાં ઓછી એક ઉંમર", "વર્ષોમાં લખો. 6 મહિના માટે 0.5 લખો."],
  bn: ["আরেকটি বয়স যোগ করুন", "বেছে নেওয়া সব বয়স", "অন্তত একটি বয়স", "বছরে লিখুন। ৬ মাসের জন্য ০.৫ লিখুন।"],
  ja: ["年齢を追加", "選んだすべての年齢", "いずれかの年齢", "年齢は歳で入力。6か月の場合は 0.5。"],
  ko: ["나이 추가", "선택한 모든 나이", "하나 이상의 나이", "만 나이로 입력하세요. 6개월은 0.5입니다."],
  hu: ["Újabb életkor", "Minden kiválasztott életkor", "Legalább egy életkor", "Években add meg. 6 hónap esetén 0,5."]
};

export function ageSummary(filters: Filters, language: LanguageCode) {
  const ages = selectedAges(filters);
  const [, all, any] = labels[language];
  const label = ages.length > 1 ? (filters.matchAnyAge ? any : all) : t(language, "age");
  return ages.length ? label + " " + ages.map(age => age.toLocaleString(language)).join(", ") : "";
}

export function FamilyAgeFilter({ filters, language, onChange }: {
  filters: Filters;
  language: LanguageCode;
  onChange: (filters: Filters) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [add, all, any, help] = labels[language];
  const { age, otherAges = [], matchAnyAge } = filters;
  const ages = selectedAges(filters);
  const update = (entry: string, others: string[]) => onChange(withAges(filters, entry, others, matchAnyAge));

  return <div className="oe-field oe-family-ages">
    <label htmlFor="oe-age">{t(language, "age")}</label>
    {otherAges.length > 0 && <div className="oe-active-filters">
      {otherAges.map(item => <button key={item} type="button"
        aria-label={t(language, "clearFilters") + " " + t(language, "age") + " " + item}
        onClick={() => {
          update(age, otherAges.filter(other => other !== item));
          input.current?.focus();
        }}>{Number(item).toLocaleString(language)} <X size={14} aria-hidden="true" /></button>)}
    </div>}
    <input id="oe-age" ref={input} type="number" min="0" max="99.99" step="0.01" inputMode="decimal"
      aria-describedby="oe-age-help" value={age}
      onChange={event => {
        const entry = event.target.value.replace(/^\./, "0.");
        if (entry && !isAge(entry)) {
          event.target.reportValidity();
          return;
        }
        update(entry, otherAges);
      }}
      onBlur={() => { if (age && otherAges.some(item => Number(item) === Number(age))) onChange(uniqueAges(filters)); }}
      placeholder={otherAges.length ? add : t(language, "any")} />
    <p className="oe-hint" id="oe-age-help">{help}</p>
    {isAge(age) && !otherAges.some(item => Number(item) === Number(age)) && ages.length < MAX_FAMILY_AGES &&
      <button className="oe-add-age" type="button" onClick={() => {
        update("", [...otherAges, age]);
        input.current?.focus();
      }}><Plus size={16} aria-hidden="true" />{add}</button>}
    {ages.length > 1 && <select aria-label={t(language, "age")} value={matchAnyAge ? "any" : "all"}
      onChange={event => onChange(withAges(filters, age, otherAges, event.target.value === "any"))}>
      <option value="all">{all}</option>
      <option value="any">{any}</option>
    </select>}
  </div>;
}
