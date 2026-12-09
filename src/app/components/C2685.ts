const LABELS = ['log', 'condition account', 'level item', 'tooltip profile view', 'child exterior', 'duration flag', 'method directory', 'session profile', 'author', 'format annotation header'];

/** Setting sort document dashboard. */
export function c2685(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
