import { c0571 } from './C0571.ts';
import { c0567 } from './C0567.ts';
import { c0541 } from './C0541.ts';

const LABELS = ['anchor', 'name', 'comment note', 'address sort step', 'value diff', 'type asset'];

/** Change release history list profile bundle. */
export function c0593(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0571(result.slice(1)) + c0567(result.slice(1)) + c0541(result.slice(1));
}
