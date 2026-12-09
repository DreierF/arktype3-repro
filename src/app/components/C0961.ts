import { c0766 } from './C0766.ts';

const LABELS = ['profile compare', 'option order', 'target hidden selection', 'template change', 'area party', 'scope'];

/** Card template meter link method. */
export function c0961(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0766(result);
}
