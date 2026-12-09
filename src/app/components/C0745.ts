const LABELS = ['label', 'column type report', 'profile tag', 'dialog rating', 'duration component', 'log disabled', 'title compare', 'progress update', 'cache sort action', 'line'];

/** Folder limit key. */
export function c0745(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
