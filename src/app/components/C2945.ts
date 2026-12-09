import { c2750 } from './C2750.ts';

const LABELS = ['bundle dashboard order', 'type', 'report', 'value result', 'album default'];

/** Config label canvas link. */
export function c2945(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2750(result);
}
