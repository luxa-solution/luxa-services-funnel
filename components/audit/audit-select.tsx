'use client';

import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';
import { useLocale } from '@/lib/locale-context';

type AuditSelectProps = {
	id: string;
	value: string;
	onValueChange: (value: string) => void;
	items: { value: string; label: string }[];
	placeholder: string;
	disabled?: boolean;
	invalid?: boolean;
	describedBy?: string;
};

export function AuditSelect({
	id,
	value,
	onValueChange,
	items,
	placeholder,
	disabled,
	invalid,
	describedBy,
}: AuditSelectProps) {
	const { dir } = useLocale();
	return (
		<Select
			items={items}
			value={value || null}
			onValueChange={(value) => onValueChange(value ?? '')}
			disabled={disabled}
		>
			<SelectTrigger
				id={id}
				aria-required='true'
				aria-invalid={invalid || undefined}
				aria-describedby={describedBy}
				className='min-h-12 w-full min-w-0 gap-3 rounded-none bg-background/70 px-3.5 py-3 text-base whitespace-normal transition-colors hover:border-primary/60 md:min-h-12 md:text-sm [&_[data-slot=select-value]]:line-clamp-none'
			>
				<SelectValue
					placeholder={placeholder}
					className='min-w-0 break-words whitespace-normal'
				/>
			</SelectTrigger>
			<SelectContent
				dir={dir}
				align='start'
				alignItemWithTrigger={false}
				sideOffset={8}
				className='max-h-[min(22rem,var(--available-height))] rounded-none border border-border bg-popover p-1.5 shadow-xl'
			>
				<SelectGroup className='p-0'>
					{items.map((item) => (
						<SelectItem
							key={item.value}
							value={item.value}
							className='min-h-11 rounded-none px-3 py-2.5 pe-9 text-sm data-highlighted:bg-accent data-highlighted:text-accent-foreground [&>span:first-child]:min-w-0 [&>span:first-child]:shrink [&>span:first-child]:whitespace-normal'
						>
							{item.label}
						</SelectItem>
					))}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
}
