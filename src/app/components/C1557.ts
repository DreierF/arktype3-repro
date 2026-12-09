import { c1359 } from './C1359.ts';
import { c1484 } from './C1484.ts';

const LABELS = ['panel collapse', 'result check archive', 'server collapse', 'message', 'percent revision role', 'uptake plugin dashboard', 'uptake empty', 'button record', 'content report added'];

/** Content name cover tree connector. */
export function c1557(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1359(label) + c1484(result);
}
