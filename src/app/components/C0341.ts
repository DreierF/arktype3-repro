const LABELS = ['message role source', 'name', 'entry', 'remark total report', 'range type progress', 'element cache index', 'build version sort', 'range', 'dialog'];

/** Dialog active action column height menu warning. */
export function c0341(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}`;
}
