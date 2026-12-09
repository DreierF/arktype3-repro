const LABELS = ['tag', 'severity', 'element', 'channel view build', 'connector rule', 'context report session', 'compare widget row', 'option collapse page', 'canvas', 'hidden snapshot', 'page editor empty'];

/** Version data release summary input uptake author. */
export function c2817(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
