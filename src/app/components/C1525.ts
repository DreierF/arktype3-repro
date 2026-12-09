const LABELS = ['token tooltip status', 'label cover config', 'history property clock', 'meter list', 'history', 'file created', 'album filter', 'icon language loading', 'child'];

/** Review type sort target diff score height. */
export function c1525(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
