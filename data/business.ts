/**
 * Business-owned values that may change without changing funnel behavior.
 * Keep contact details and investment guidance here, then import them elsewhere.
 */
export const business = {
	brandName: 'Luxa',
	websiteUrl: 'https://www.luxasolution.com',
	contact: {
		email: 'hello@luxasolution.com',
		bookingUrl: 'https://calendly.com/hello-luxasolution',
	},
	investment: {
		currency: 'NGN',
		currencySymbol: '₦',
		fullBuild: { minimum: 1_000_000, maximum: 6_000_000 },
	},
} as const;

export function formatInvestmentAmount(amount: number) {
	return `${business.investment.currencySymbol}${new Intl.NumberFormat('en-NG').format(amount)}`;
}

export const fullBuildRange = `${formatInvestmentAmount(business.investment.fullBuild.minimum)}–${formatInvestmentAmount(business.investment.fullBuild.maximum)}`;

// Retained keys support existing budget labels without inventing new price bands.
export const investmentRanges = {
	starter: fullBuildRange,
	focused: fullBuildRange,
	expanded: `${formatInvestmentAmount(business.investment.fullBuild.maximum)}+`,
} as const;
