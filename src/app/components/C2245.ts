const LABELS = ['origin area', 'connector event', 'role icon check', 'size', 'hidden active width', 'connector', 'preview bundle', 'height summary view', 'detail'];

/** Selection directory empty depth data height. */
export function c2245(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
