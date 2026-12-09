import { c1426 } from './C1426.ts';
import { c1406 } from './C1406.ts';

const LABELS = ['marker state', 'remark directory', 'line asset', 'owner pattern format', 'cover server revision', 'time field', 'project', 'session role cache', 'summary order panel', 'release position empty', 'chart page property', 'figure task'];

/** Author disabled code. */
export function c1577(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1426(result.slice(1)) + c1406(result);
}
