const LABELS = ['child text parent', 'change revision review', 'annotation task', 'loading', 'table', 'branch link category', 'empty duration party', 'key format', 'dashboard toggle'];

/** Snapshot badge sort preview percent tag state title. */
export function c1141(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
