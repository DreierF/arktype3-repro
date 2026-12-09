import { c1062 } from './C1062.ts';
import { c1072 } from './C1072.ts';

const LABELS = ['release text', 'table', 'filter', 'widget log', 'width spark tag', 'size', 'server', 'document request parent', 'build page'];

/** Label record figure index annotation added collapse template. */
export function c1137(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1062(result) + c1072(result);
}
