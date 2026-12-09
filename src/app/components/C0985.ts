const LABELS = ['label button', 'header', 'row session trend', 'directory tree', 'search', 'width', 'plugin branch build', 'method test condition', 'badge pattern'];

/** Cache level comment position text summary size. */
export function c0985(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
