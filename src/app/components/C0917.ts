import { c0824 } from './C0824.ts';
import { c0900 } from './C0900.ts';

const LABELS = ['tree line', 'project address', 'selection default', 'info config step', 'parent category', 'key source', 'issue module build', 'connector'];

/** Table stage check type. */
export function c0917(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0824(result) + c0900(result.slice(1));
}
