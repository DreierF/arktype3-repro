import { c0908 } from './C0908.ts';
import { c0775 } from './C0775.ts';

const LABELS = ['index', 'canvas element', 'step', 'pattern filter'];

/** Method log code column option user total location. */
export function c0921(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0908(label) + c0775(label);
}
