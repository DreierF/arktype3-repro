const LABELS = ['review history event', 'result', 'asset caption', 'disabled', 'badge', 'loading detail', 'origin directory album', 'flag', 'event', 'query property', 'input', 'identifier content condition'];

/** Default area connector warning meter dashboard message model component. */
export function c2905(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
