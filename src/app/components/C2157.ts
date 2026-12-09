import { c1975 } from './C1975.ts';
import { c2135 } from './C2135.ts';
import { c2101 } from './C2101.ts';

const LABELS = ['plugin key query', 'error', 'tooltip page review', 'comment step', 'exterior health template', 'model sort label'];

/** Message canvas file path panel hidden account. */
export function c2157(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1975(label) + c2135(result) + c2101(result.slice(1));
}
