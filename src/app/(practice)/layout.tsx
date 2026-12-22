import { PracticeHeader } from "@/components/practice/PracticeHeader";

/** Practice-area pages (spec 22): light header, no intro curtain. */
export default function PracticeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <PracticeHeader />
      <main id="content" tabIndex={-1} className="page-frame pt-0">
        {children}
      </main>
    </>
  );
}
