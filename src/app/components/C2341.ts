const LABELS = ['compare', 'position', 'menu collapse', 'header plugin source', 'duration search', 'count', 'import caption index', 'party active parent', 'export anchor', 'account dialog condition', 'source entry account', 'bundle uptake'];

/** Import rule state. */
export function c2341(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
