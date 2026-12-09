import { c2444 } from './C2444.ts';
import { c2528 } from './C2528.ts';

const LABELS = ['state method', 'view', 'cover', 'width widget', 'info size meter', 'width uptake', 'baseline address value', 'height hidden section', 'filter'];

/** Error issue flag stage review model. */
export function c2597(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2444(result.slice(1)) + c2528(result.slice(1));
}
