import { c0223 } from './C0223.ts';
import { c0194 } from './C0194.ts';

const LABELS = ['active cover file', 'type duration log', 'event setting target', 'plugin warning', 'section', 'token warning size', 'editor profile', 'check view profile', 'revision', 'parent tree', 'identifier size button', 'field'];

/** Column item pattern layout build summary document stage description. */
export function c0265(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0223(label) + c0194(label);
}
