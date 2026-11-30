import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import routes from '@/data/routes.json';
import { renderToReact } from '@/lib/content';
type Params = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
const all = routes as Record<string, string>;
export function generateStaticParams() { return Object.keys(all).filter((p) => p !== '/').map((p) => ({ slug: p.split('/').filter(Boolean) })); }
async function getPage(params: Params['params']) { const { slug } = await params; const file = all[`/${slug.join('/')}/`]; return file ? (await import(`@/data/pages/${file}.json`)).default : null; }
export async function generateMetadata({ params }: Params): Promise<Metadata> { const data = await getPage(params); return data ? { title: data.title, description: data.description } : {}; }
export default async function Page({ params }: Params) { const data = await getPage(params); if (!data) notFound(); return <main>{renderToReact(data.tree)}</main>; }
