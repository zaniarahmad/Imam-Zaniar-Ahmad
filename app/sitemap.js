import { siteContent } from '../lib/site-content';
import {blogCategories} from '../lib/blog-categories';

export default function sitemap() {
  const routes = [
    { path: '/', lastModified: '2026-11-02' },
    { path: '/about', lastModified: '2026-09-22' },
    { path: '/nikah', lastModified: '2026-10-10' },
    { path: '/locations', lastModified: '2026-09-24' },
    { path: '/lectures', lastModified: '2026-09-22' },
    { path: '/workshops', lastModified: '2026-10-11' },
    { path: '/testimonials', lastModified: '2026-09-22' },
    { path: '/projects', lastModified: '2026-07-27' },
    { path: '/media', lastModified: '2026-10-11' },
    { path: '/upcoming-book', lastModified: '2026-11-23' },
    { path: '/blog', lastModified: siteContent.blogPosts[0].date },
    { path: '/contact', lastModified: '2026-09-22' },
    { path: '/privacy', lastModified: '2026-07-27' },
    { path: '/accessibility', lastModified: '2026-07-27' },
  ];

  const staticUrls = routes.map((route) => ({
    url: `${siteContent.siteUrl}${route.path}`,
    lastModified: new Date(route.lastModified),
  }));

  const blogUrls = siteContent.blogPosts.map((post) => ({
    url: `${siteContent.siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated || post.date),
  }));

  const locationUrls = siteContent.locationPages.map((location) => ({
    url: `${siteContent.siteUrl}/locations/${location.slug}`,
    lastModified: new Date(location.updated || '2026-09-24'),
  }));

  return [...staticUrls, ...locationUrls, ...blogUrls,...blogCategories.map(c=>({url:`${siteContent.siteUrl}/blog/category/${c.id}`}))];
}
