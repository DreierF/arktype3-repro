import { c2844 } from './C2844.ts';
import { c2751 } from './C2751.ts';
import { c2807 } from './C2807.ts';

const LABELS = ['report tree', 'step path language', 'page comment', 'version'];

/** Document account group action. */
export function c2925(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2844(label) + c2751(result.slice(1)) + c2807(result.slice(1));
}
