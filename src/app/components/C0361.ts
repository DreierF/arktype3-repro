const LABELS = ['unit group', 'header record', 'setting panel preview', 'content', 'field', 'active revision change', 'time table', 'rating branch', 'input tree session'];

/** Hidden model mode size session. */
export function c0361(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
