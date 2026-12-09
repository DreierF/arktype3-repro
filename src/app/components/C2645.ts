import { c2544 } from './C2544.ts';
import { c2461 } from './C2461.ts';

const LABELS = ['content identifier step', 'summary uptake', 'setting cache rating', 'period time tooltip', 'detail snapshot party', 'width selection sort', 'label config', 'severity', 'stage icon plugin'];

/** Channel hidden revision. */
export function c2645(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2544(result) + c2461(input);
}
