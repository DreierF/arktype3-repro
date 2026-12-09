import { c2849 } from './C2849.ts';
import { c2937 } from './C2937.ts';
import { c2928 } from './C2928.ts';

const LABELS = ['depth section', 'period', 'config identifier', 'rating toggle', 'author', 'alert', 'period plugin', 'change album health'];

/** Active icon style. */
export function c2997(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2849(result.slice(1)) + c2937(result) + c2928(label);
}
