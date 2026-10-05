import { caseStudies } from '@/data/case-studies';
import type { MetadataRoute } from 'next';
import { corePaths, siteUrl } from '@/lib/seo';
import { projects } from '@/data/projects';
export default function sitemap(): MetadataRoute.Sitemap {
	if (!siteUrl) return [];
	return [
		...new Set([
			...corePaths,
			...projects.map((p) => '/case-studies/' + p.slug),
			...caseStudies.map((c) => c.href),
		]),
	].map((path) => ({ url: siteUrl + path }));
}
