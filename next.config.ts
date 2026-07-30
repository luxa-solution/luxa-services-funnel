import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	async redirects() {
		return [
			{
				source: '/case-studies/rawdah-lms-operations-dashboard',
				destination: '/case-studies/rawdah-school-management-system',
				permanent: true,
			},
		];
	},
};

export default nextConfig;
