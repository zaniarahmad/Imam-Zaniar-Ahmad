import Link from 'next/link';
import {notFound} from 'next/navigation';
import {blogCategories} from '../../../../lib/blog-categories';
import {siteContent} from '../../../../lib/site-content';
import {buildMetadata} from '../../../../lib/metadata';
import BlogFilter from '../../../components/blog-filter';
export function generateStaticParams(){return blogCategories.map(c=>({category:c.id}));}
export function generateMetadata({params,searchParams}){const c=blogCategories.find(c=>c.id===params.category);return c?buildMetadata({title:`${c.name} Articles`,description:c.description,path:`/blog/category/${c.id}${Number(searchParams.page)>1?`?page=${Number(searchParams.page)}`:''}`}):{robots:{index:false}};}
export default function Page({params,searchParams}){const c=blogCategories.find(c=>c.id===params.category);if(!c)notFound();return <div className="page-shell"><section className="section"><nav aria-label="Breadcrumb"><Link href="/blog">Blog</Link> / {c.name}</nav><h1>{c.name}</h1><p className="section-lead">{c.description}</p><BlogFilter posts={siteContent.blogPosts.filter(p=>p.category===c.name)} category={c} page={searchParams.page} /></section></div>;}
