import { Header } from "@/components/header/Header";

/** Practice-area pages (spec 22): header over the dark hero card, no intro curtain. */
export default function PracticeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header innerPage />
      <main id="content" tabIndex={-1} className="page-frame">
        {children}
      </main>
    </>
  );
}
