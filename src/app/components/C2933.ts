import { c2813 } from './C2813.ts';
import { c2795 } from './C2795.ts';

const LABELS = ['branch type time', 'time condition', 'language page', 'source check', 'server', 'document remark title', 'location empty', 'account caption', 'export', 'style option'];

/** Table request party area snapshot dependency duration collapse group. */
export function c2933(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2813(input) + c2795(result);
}
