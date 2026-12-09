const LABELS = ['filter directory style', 'layout cover', 'branch history', 'token added', 'uptake height duration', 'input search canvas', 'key folder', 'menu', 'trend location plugin'];

/** Index menu height step detail tooltip line. */
export function c1817(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
