import { c0040 } from './C0040.ts';
import { c0000 } from './C0000.ts';

const LABELS = ['total item menu', 'version expand event', 'loading format state', 'duration unit party', 'page meter active', 'depth annotation'];

/** Index created scope summary test count default stage file. */
export function c0061(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0040(label) + c0000(input);
}
