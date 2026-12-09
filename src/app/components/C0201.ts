const LABELS = ['status', 'mode percent setting', 'element code language', 'remark log', 'category', 'folder', 'format file session', 'model percent input'];

/** Status language format pattern. */
export function c0201(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
