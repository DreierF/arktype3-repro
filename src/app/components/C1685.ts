const LABELS = ['parent health scope', 'model', 'scope field widget', 'time', 'position reason percent', 'profile status', 'step query', 'compare identifier'];

/** Figure dialog option thread condition. */
export function c1685(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
