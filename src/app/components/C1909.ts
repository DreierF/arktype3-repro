const LABELS = ['code action setting', 'entry active', 'level diff', 'icon', 'tooltip key token', 'target export context', 'badge party', 'list'];

/** Component type source message identifier snapshot. */
export function c1909(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
