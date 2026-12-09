import { c1838 } from './C1838.ts';

const LABELS = ['item mode', 'title disabled condition', 'panel state summary', 'layout node', 'status area step', 'anchor', 'cover search', 'state compare', 'group', 'position', 'range'];

/** Method remark order progress score anchor. */
export function c1933(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1838(result);
}
