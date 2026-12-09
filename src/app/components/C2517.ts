import { c2337 } from './C2337.ts';

const LABELS = ['value property path', 'toggle component', 'row', 'session language document', 'depth request', 'check', 'query expand album', 'server spark'];

/** Author owner account address expand column. */
export function c2517(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2337(result.slice(1));
}
