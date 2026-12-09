import { c1337 } from './C1337.ts';
import { c1255 } from './C1255.ts';
import { c1294 } from './C1294.ts';

const LABELS = ['role width area', 'context collapse source', 'release', 'disabled project review', 'action page added', 'list code context', 'plugin dashboard log'];

/** Input state property parent profile log. */
export function c1345(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1337(input) + c1255(input) + c1294(result);
}
