export function supabaseRequestHeaders(apiKey: string, prefer?: string) {
	const isLegacyJwt = apiKey.startsWith('eyJ');

	return {
		apikey: apiKey,
		...(isLegacyJwt ? { Authorization: `Bearer ${apiKey}` } : {}),
		Accept: 'application/json',
		'Content-Type': 'application/json',
		...(prefer ? { Prefer: prefer } : {}),
	};
}
