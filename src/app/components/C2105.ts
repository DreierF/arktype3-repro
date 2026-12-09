import { c1994 } from './C1994.ts';
import { c2047 } from './C2047.ts';

const LABELS = ['diff condition', 'input element category', 'bundle note note', 'period context', 'loading build', 'line field', 'record', 'text score', 'description plugin', 'channel date menu', 'account release', 'rule'];

/** Rule location scope child view update message. */
export function c2105(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1994(result.slice(1)) + c2047(input);
}
