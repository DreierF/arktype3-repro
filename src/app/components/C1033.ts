const LABELS = ['warning', 'position directory', 'plugin row empty', 'hidden', 'input node', 'unit marker', 'config'];

/** Uptake width icon element toggle header step session session. */
export function c1033(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
