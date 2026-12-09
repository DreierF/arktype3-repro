const LABELS = ['editor', 'summary loading content', 'document', 'profile', 'reason total build', 'import trend check', 'added', 'level parent', 'baseline request tree'];

/** Remark compare log source. */
export function c0001(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
