import { HeadingAccent } from '@/components/marketing/heading-accent';
import { cn } from '@/lib/utils';

type EyebrowProps = {
	children: string;
	className?: string;
};

export function Eyebrow({ children, className }: EyebrowProps) {
	return <p className={cn('vh-eyebrow', className)}>{children}</p>;
}

type SectionHeadingProps = {
	eyebrow?: string;
	title: string;
	description?: string;
	align?: 'left' | 'center';
	className?: string;
};

export function SectionHeading({
	eyebrow,
	title,
	description,
	align = 'left',
	className,
}: SectionHeadingProps) {
	return (
		<div
			className={cn(
				'max-w-2xl space-y-4',
				align === 'center' && 'mx-auto text-center',
				className,
			)}
		>
			{eyebrow ? (
				<Eyebrow className={cn(align === 'center' && 'justify-center')}>
					{eyebrow}
				</Eyebrow>
			) : null}
			<h2 className='vh-section-title'>
				<HeadingAccent>{title}</HeadingAccent>
			</h2>
			{description ? <p className='vh-supporting'>{description}</p> : null}
		</div>
	);
}
