import { c2003 } from './C2003.ts';
import { c2093 } from './C2093.ts';
import { c1990 } from './C1990.ts';

const LABELS = ['exterior document', 'column', 'spark dialog', 'update added connector'];

/** Line marker exterior connector change log. */
export function c2177(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2003(result.slice(1)) + c2093(label) + c1990(label);
}
