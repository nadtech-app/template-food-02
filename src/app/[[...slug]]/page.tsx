import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import routes from "@/data/routes.json";
import { PageScripts, type ScriptItem } from "@/components/page-scripts";

type PageData = { path: string; lang: string; title: string; description: string; bodyClass: string; styles: string; body: string; scripts: ScriptItem[] };
type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

const toKey = (slug?: string[]) => (slug?.length ? `/${slug.join("/")}/` : "/");
const fileFor = (slug?: string[]) => {
  const map = routes as Record<string, string>;
  const key = toKey(slug);
  return map[key] ?? map[key.slice(0, -1)];
};
const load = (slug?: string[]): PageData | null => {
  const file = fileFor(slug);
  return file ? JSON.parse(readFileSync(path.join(process.cwd(), "src/data/pages", `${file}.json`), "utf8")) : null;
};

export function generateStaticParams() {
  return Object.keys(routes).map((p) => ({ slug: p.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = load((await params).slug);
  return page ? { title: page.title, description: page.description } : {};
}

export default async function Page({ params }: Props) {
  const page = load((await params).slug);
  if (!page) notFound();
  return (
    <>
      <div hidden suppressHydrationWarning dangerouslySetInnerHTML={{ __html: page.styles }} />
      <div style={{ display: "contents" }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: page.body }} />
      <PageScripts scripts={page.scripts} bodyClass={page.bodyClass} lang={page.lang} />
    </>
  );
}
