const LABELS = ['limit table toggle', 'limit', 'option', 'branch tag album', 'task created', 'depth comment dashboard', 'bundle result', 'disabled message revision'];

/** Dialog module active unit format chart check plugin. */
export function c2757(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
