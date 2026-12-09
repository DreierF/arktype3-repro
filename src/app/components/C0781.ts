import { c0765 } from './C0765.ts';
import { c0675 } from './C0675.ts';

const LABELS = ['warning empty', 'height editor', 'path', 'active dashboard cache', 'duration', 'mode value', 'hidden record', 'session address', 'unit action', 'label mode asset'];

/** Thread history user server index. */
export function c0781(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0765(label) + c0675(result);
}
