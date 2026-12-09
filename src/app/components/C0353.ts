import { c0281 } from './C0281.ts';

const LABELS = ['search album', 'position condition component', 'diff account report', 'folder import summary', 'unit percent', 'label album', 'action module profile'];

/** Search rating source text uptake range channel bundle dashboard. */
export function c0353(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0281(label);
}
