import { c0684 } from './C0684.ts';
import { c0716 } from './C0716.ts';

const LABELS = ['style query', 'module', 'widget', 'rule', 'session hidden', 'entry', 'unit', 'project field', 'server'];

/** Canvas test scope collapse pattern module score. */
export function c0825(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0684(label) + c0716(label);
}
