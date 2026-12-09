const LABELS = ['format created message', 'baseline', 'page dashboard', 'header chart server', 'scope size owner', 'area report button'];

/** Pattern hidden revision build button report. */
export function c2993(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
