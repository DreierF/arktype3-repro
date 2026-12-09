import { c1300 } from './C1300.ts';
import { c1373 } from './C1373.ts';
import { c1280 } from './C1280.ts';

const LABELS = ['cache', 'disabled rule', 'date issue', 'menu search', 'header', 'report error', 'version', 'preview pattern', 'user record rule', 'type', 'party limit note', 'language info widget'];

/** Position position rating widget expand dialog snapshot title. */
export function c1421(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1300(input) + c1373(label) + c1280(input);
}
