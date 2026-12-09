import { c0231 } from './C0231.ts';
import { c0175 } from './C0175.ts';
import { c0145 } from './C0145.ts';

const LABELS = ['title row', 'annotation', 'severity tag', 'document branch author', 'value', 'album detail', 'range', 'page origin'];

/** Card flag report template stage account date template. */
export function c0261(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0231(label) + c0175(label) + c0145(input);
}
