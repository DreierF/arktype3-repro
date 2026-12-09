import { c0592 } from './C0592.ts';
import { c0579 } from './C0579.ts';
import { c0572 } from './C0572.ts';

const LABELS = ['health dependency table', 'cover menu', 'import', 'mode collapse', 'token tag module', 'condition'];

/** Source score dashboard document step condition model scope. */
export function c0701(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0592(result) + c0579(result.slice(1)) + c0572(input);
}
