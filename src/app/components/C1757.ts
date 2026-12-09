const LABELS = ['flag owner', 'index default summary', 'alert connector disabled', 'address', 'active', 'info', 'version', 'asset'];

/** Area severity session widget count duration session. */
export function c1757(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
