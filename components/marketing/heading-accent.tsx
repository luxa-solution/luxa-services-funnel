/** Keep heading text intact while giving short English phrases a script accent. */
export function HeadingAccent({ children }: { children: string }) {
	if (/[\u0600-\u06ff]/.test(children)) return children;
	const words = children.trim().split(/\s+/);
	const prefix = words.slice(0, -2).join(' ');
	const accent = words.slice(-2).join(' ');
	return (
		<>
			{prefix && <>{prefix} </>}
			<span className='display-accent'>{accent}</span>
		</>
	);
}
