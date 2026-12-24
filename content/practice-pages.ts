import type { z } from "zod";
import type { PracticePage } from "./schema";

/**
 * Practice-area pages (spec 22). One entry per page, in the home page's area order.
 * Copy is a draft for Yossi's review until `approved` is true; until then the page is built on previews only.
 * Bar advertising rules: no promised outcome, no comparison, no "the best".
 */
export const practicePagesContent = [
  {
    id: "family",
    path: "/family-law",
    metaTitle: "עורך דין לדיני משפחה וירושה בחדרה",
    metaDescription:
      "עו״ד יוסי שוקרון כהן, עורך דין ונוטריון בחדרה: גירושין וחלוקת רכוש, צוואות וירושות, הסכמי ממון וייפוי כוח מתמשך, בטיפול אישי.",
    h1: ["דיני משפחה וירושה", "בחדרה"],
    lead: "כשהמשפחה משתנה, ההחלטות של היום נשארות לשנים. גירושין, ירושות, הסכמי ממון וייפוי כוח מתמשך.",
    // The home page's seven, plus the enduring power of attorney (moved from notary, Yossi 2026-11-24).
    // The detail lines are a draft for Yossi (2026-12-24).
    services: [
      { name: "גירושין וחלוקת רכוש", icon: "scale", detail: "הסכם גירושין, איזון משאבים ופירוק שיתוף" },
      { name: "מחלוקות בין בני משפחה", icon: "users", detail: "משא ומתן, גישור, וכשצריך גם בית המשפט" },
      { name: "צוואות, ירושות ועיזבונות", icon: "scroll", detail: "עריכת צוואה וליווי בחלוקת עיזבון" },
      { name: "צווי ירושה", icon: "stamp", detail: "הגשה לרשם הירושות וטיפול בהתנגדויות" },
      { name: "צווי הורות פסיקתיים", icon: "baby", detail: "הכרה משפטית בהורות" },
      { name: "הסכמי ממון", icon: "handshake", detail: "לפני הנישואין או במהלכם" },
      { name: "ידועים בציבור", icon: "heart-handshake", detail: "הסכם חיים משותפים וזכויות" },
      { name: "ייפוי כוח מתמשך", icon: "shield-check", detail: "מי יחליט בשבילכם, אם יום אחד לא תוכלו" },
    ],
    // Yossi's own words, from the About section.
    pullQuote: "לא בכל מחלוקת חייבים להגיע לבית המשפט. לעיתים הדרך הנכונה היא פתרון מוסכם, במשא ומתן או בגישור.",
    faqTopic: "דיני משפחה",
    faq: [
      {
        question: "כמה זמן לוקח הליך גירושין?",
        answer:
          "זה תלוי בעיקר בשאלה אם יש הסכמה. בשיחה הראשונה עוברים על המצב שלכם ומקבלים הערכה של הדרך ושל לוחות הזמנים.",
      },
      {
        question: "אפשר להגיע להסכם בלי בית משפט?",
        answer: "במקרים רבים כן, במשא ומתן או בגישור. כשאין הסכמה, המשרד מייצג גם בבית המשפט לענייני משפחה.",
      },
      { question: "מתי צריך צו ירושה ומתי צו קיום צוואה?", answer: "[placeholder: תשובה מיוסי]" },
      { question: "מה זה ייפוי כוח מתמשך, ולמי הוא מתאים?", answer: "[placeholder: תשובה מיוסי]" },
    ],
    approved: false,
  },
] satisfies z.input<typeof PracticePage>[];
