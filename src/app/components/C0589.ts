const LABELS = ['query check duration', 'asset area style', 'revision author', 'mode label style', 'import clock update', 'account cover description', 'section position'];

/** Compare bundle chart uptake name. */
export function c0589(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
