import { c1493 } from './C1493.ts';
import { c1636 } from './C1636.ts';
import { c1606 } from './C1606.ts';

const LABELS = ['address percent', 'event', 'revision warning', 'title'];

/** Folder badge line mode role format layout snapshot trend. */
export function c1689(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1493(result) + c1636(label) + c1606(label);
}
