import { c2079 } from './C2079.ts';
import { c2184 } from './C2184.ts';
import { c2178 } from './C2178.ts';

const LABELS = ['line period', 'reason level width', 'task filter check', 'module document detail', 'history menu dashboard', 'content issue', 'cover element', 'depth', 'plugin action event'];

/** Session disabled label count section icon profile document remark. */
export function c2237(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2079(result.slice(1)) + c2184(result.slice(1)) + c2178(input);
}
