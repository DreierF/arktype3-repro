const LABELS = ['text context report', 'template', 'area query info', 'stage', 'server task', 'index reason document', 'view', 'message project', 'header project', 'editor entry test', 'percent module template', 'category size default'];

/** Expand depth plugin. */
export function c0281(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
