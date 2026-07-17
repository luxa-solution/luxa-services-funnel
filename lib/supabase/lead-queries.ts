export function recentLeadSubmissionsQuery(sourceHash: string, since: Date) {
	return new URLSearchParams({
		select: 'id',
		origin: 'eq.website',
		source_hash: `eq.${sourceHash}`,
		created_at: `gte.${since.toISOString()}`,
		limit: '5',
	});
}
