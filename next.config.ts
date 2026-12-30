import type { NextConfig } from 'next';
import { business } from './data/business';

const nextConfig: NextConfig = {
	async redirects() {
		return [
			// Production alias only; preview deployments use other hosts.
			{
				source: '/:path*',
				has: [{ type: 'host', value: 'luxa-funnel\\.vercel\\.app' }],
				destination: `${business.websiteUrl}/:path*`,
				permanent: true,
			},
			{
				source: '/case-studies/rawdah-lms-operations-dashboard',
				destination: '/case-studies/rawdah-school-management-system',
				permanent: true,
			},
			{
				source: '/solutions/custom-lms',
				destination: '/solutions#custom-lms',
				permanent: true,
			},
			{
				source: '/solutions/business-dashboards',
				destination: '/solutions#business-dashboards',
				permanent: true,
			},
			{
				source: '/solutions/internal-tools',
				destination: '/solutions#internal-tools',
				permanent: true,
			},
			{
				source: '/solutions/saas-portals',
				destination: '/solutions#saas-portals',
				permanent: true,
			},
		];
	},
};

export default nextConfig;
