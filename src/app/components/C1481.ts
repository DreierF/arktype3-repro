import { c1409 } from './C1409.ts';
import { c1473 } from './C1473.ts';

const LABELS = ['location input', 'branch state', 'input comment', 'dialog', 'error rating cover'];

/** Parent trend album time content input. */
export function c1481(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1409(result.slice(1)) + c1473(result.slice(1));
}
