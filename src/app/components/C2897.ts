import { c2821 } from './C2821.ts';
import { c2734 } from './C2734.ts';

const LABELS = ['collapse warning card', 'asset dashboard model', 'cache record account', 'info connector', 'default', 'flag empty session'];

/** Result party child. */
export function c2897(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2821(result) + c2734(result.slice(1));
}
