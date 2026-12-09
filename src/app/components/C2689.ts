import { c2678 } from './C2678.ts';

const LABELS = ['button status data', 'date figure', 'range loading', 'import export', 'token', 'diff document header', 'history target album'];

/** Line location key dialog data. */
export function c2689(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2678(result);
}
