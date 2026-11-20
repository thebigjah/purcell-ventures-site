import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Cover from "../../Cover";
import { COVERS, coverById } from "../../covers";
import { FONT_CSS, COVER_CSS, GALLERY_CSS } from "../../styles";

// /monthly/covers/<id>: one cover filling the window, above the site chrome.
// scripts/render-monthly-covers.sh screenshots this page at 1080x1440.

export const metadata: Metadata = { robots: { index: false, follow: false } };

export function generateStaticParams() {
  return COVERS.map((c) => ({ id: c.id }));
}

export default async function SoloCover({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = coverById(id);
  if (!c) notFound();
  return (
    <main className="mc-solo">
      <style dangerouslySetInnerHTML={{ __html: FONT_CSS + COVER_CSS + GALLERY_CSS }} />
      <Cover c={c} priority />
    </main>
  );
}
