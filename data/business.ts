/**
 * Business-owned values that may change without changing funnel behavior.
 * Keep contact details and investment guidance here, then import them elsewhere.
 */
export const business = {
	brandName: 'Luxa',
	/** The only place the public site URL is set. No trailing slash. */
	websiteUrl: 'https://www.luxasolution.com',
	contact: {
		email: 'hello@luxasolution.com',
		bookingUrl: 'https://calendly.com/hello-luxasolution',
	},
	investment: {
		currencySymbol: '$',
		thousandsSuffix: 'k',
		focusedImprovement: { minimumThousands: 1.5 },
		tiers: {
			starter: { minimumThousands: 8, maximumThousands: 15 },
			focused: { minimumThousands: 15, maximumThousands: 35 },
			expanded: { minimumThousands: 35 },
		},
	},
} as const;

export type InvestmentTier = keyof typeof business.investment.tiers;

export function formatInvestmentAmount(thousands: number) {
	return `${business.investment.currencySymbol}${thousands}${business.investment.thousandsSuffix}`;
}

export function getInvestmentRange(tier: InvestmentTier) {
	const range = business.investment.tiers[tier];
	const minimum = formatInvestmentAmount(range.minimumThousands);

	return 'maximumThousands' in range
		? `${minimum}-${formatInvestmentAmount(range.maximumThousands)}`
		: `${minimum}+`;
}

export const investmentRanges = {
	starter: getInvestmentRange('starter'),
	focused: getInvestmentRange('focused'),
	expanded: getInvestmentRange('expanded'),
} as const;
