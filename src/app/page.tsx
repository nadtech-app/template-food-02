import { renderToReact } from '@/lib/content';
import page from '@/data/pages/home.json';
export default function Home() { return <main>{renderToReact(page.tree)}</main>; }
