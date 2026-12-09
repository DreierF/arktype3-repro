import { c2434 } from './C2434.ts';
import { c2300 } from './C2300.ts';
import { c2448 } from './C2448.ts';

const LABELS = ['remark', 'caption stage', 'name', 'text thread', 'report added widget', 'sort module', 'owner link item', 'badge event description', 'collapse', 'column selection order', 'setting'];

/** Link folder setting cover input project pattern format empty. */
export function c2449(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2434(label) + c2300(result.slice(1)) + c2448(result.slice(1));
}
