import { c0259 } from './C0259.ts';
import { c0273 } from './C0273.ts';
import { c0367 } from './C0367.ts';

const LABELS = ['rule score author', 'review item cache', 'canvas category project', 'owner element branch', 'annotation', 'hidden diff', 'progress column format', 'setting channel search', 'dependency bundle', 'caption rating page', 'list'];

/** View file created index rating hidden message. */
export function c0393(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0259(label) + c0273(result.slice(1)) + c0367(result);
}
