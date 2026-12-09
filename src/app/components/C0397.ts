import { c0393 } from './C0393.ts';

const LABELS = ['result location', 'value', 'comment', 'session identifier', 'field percent action'];

/** Context format value property default. */
export function c0397(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0393(result);
}
