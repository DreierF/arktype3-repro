const LABELS = ['issue origin', 'panel property icon', 'version', 'created', 'type index directory', 'marker data', 'stage result annotation', 'check'];

/** Report date info tree data table. */
export function c2009(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
