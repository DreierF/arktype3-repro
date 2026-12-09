import { c2622 } from './C2622.ts';

const LABELS = ['meter template layout', 'dialog group origin', 'list', 'duration', 'content export value', 'severity file user', 'tag name', 'request added issue', 'build test period', 'badge template', 'selection input'];

/** Profile condition size default figure filter. */
export function c2697(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2622(label);
}
