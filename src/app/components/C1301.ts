import { c1152 } from './C1152.ts';
import { c1263 } from './C1263.ts';

const LABELS = ['tooltip state', 'revision spark account', 'entry', 'rule', 'selection', 'date tag', 'range action parent'];

/** Folder stage count sort row condition data. */
export function c1301(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1152(input) + c1263(label);
}
