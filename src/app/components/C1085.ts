import { c0953 } from './C0953.ts';
import { c0952 } from './C0952.ts';
import { c0899 } from './C0899.ts';

const LABELS = ['cache condition size', 'field rule default', 'widget', 'height marker', 'view snapshot', 'empty', 'module', 'alert', 'pattern message', 'marker project', 'value limit document', 'setting widget'];

/** Range cover dependency editor. */
export function c1085(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0953(label) + c0952(result) + c0899(label);
}
