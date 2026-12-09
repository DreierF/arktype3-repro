import { c1210 } from './C1210.ts';
import { c1142 } from './C1142.ts';
import { c1125 } from './C1125.ts';

const LABELS = ['record total percent', 'bundle title', 'tree table', 'issue', 'action', 'time message', 'cover header', 'method dashboard exterior', 'list comment key'];

/** Entry path user dialog chart widget role limit empty. */
export function c1229(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1210(result.slice(1)) + c1142(result) + c1125(label);
}
