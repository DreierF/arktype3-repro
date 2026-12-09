import { c0832 } from './C0832.ts';
import { c0770 } from './C0770.ts';
import { c0728 } from './C0728.ts';

const LABELS = ['width exterior', 'uptake', 'import method chart', 'state', 'severity content', 'source default query', 'date rating category', 'status list', 'column table remark', 'editor', 'area report', 'preview widget update'];

/** Clock step snapshot diff mode baseline panel duration address. */
export function c0925(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0832(result) + c0770(input) + c0728(result);
}
