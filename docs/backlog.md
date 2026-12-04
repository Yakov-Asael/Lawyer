# משימות עתידיות (לא דחוף)

רשימה אחת לכל מה שנדחה. כשמשימה נכנסת לעבודה, היא עוברת ל-PR משלה ונמחקת מכאן.

| # | משימה | מי | הערות |
|---|---|---|---|
| 1 | ~~צילומי המשרד והבניין לפרופיל בגוגל~~ **בוצע 2026-11-29** | יוסי | שלוש תמונות פנים הועלו לגוגל (נבדקו, אין מסמך קריא). באתר: נוסה חדר הישיבות באודות ונדחה (2026-11-30), נשאר הפורטרט. עוד חסרה חזית הבניין עם השלט |
| 2 | להחליף את המייל `shukruny@smile.net.il` | יוסי מחליט, יעקב מקים | בקשה של יוסי. אפשרויות: Gmail רגיל (חינם), או מייל על הדומיין (`office@yossi-shukrun.com`) דרך ספק בתשלום או הפניית מייל חינמית לתיבה קיימת. 🔴 החלטה על עלות. אחרי ההחלפה: לעדכן `content/site.ts`, הפרופיל בגוגל ודפי זהב |
| 3 | תיקון הכתובת ב-B144 (29 ל-27) | יוסי | ראה `docs/google-business-profile.md` סעיף 8 |
| 4 | קמפיין Google Ads | החלטת יוסי | נדחה. דורש תקציב, נוסח מודעות לפי כללי הלשכה, מעקב המרות והודעת עוגיות ופרטיות לפני השקה |
| 5 | **לחזור ל-Netlify Free** לפני החידוש ב-24.12 | יעקב | שודרג ל-Personal ב-29.11 כי נגמרו הקרדיטים. משיטת העבודה החדשה (integration, ושחרור ל-main בקבוצות) Free מספיק. Netlify > Team > Usage & billing > Change plan. אחרי החזרה: לוודא שתג "Powered by Netlify" עדיין כבוי (Project configuration > General) |

## text-trim never reaches the buttons (found 2026-12-04, 🟡)
`buttonVariants` puts `text-trim` (globals.css, line-height 1 + text-box trim) on every button, but tailwind-merge reads
it as a text colour and drops it once a variant adds `text-ink`/`text-stone`/`text-on-dark`. So no button on the site
has had it since spec 01. Fix: `extendTailwindMerge` with a `text-trim` class group in `src/lib/utils.ts`. It changes
the vertical centring of every button label, so it needs before/after screenshots and owner approval first.
