const LABELS = ['preview entry', 'severity type', 'branch diff', 'severity filter request', 'style alert column', 'link total field', 'section duration', 'query editor', 'detail order', 'period directory project', 'model default'];

/** Tree plugin info parent revision style range dependency plugin. */
export function c0693(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
