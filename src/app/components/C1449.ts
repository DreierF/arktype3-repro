import { c1374 } from './C1374.ts';
import { c1350 } from './C1350.ts';

const LABELS = ['card preview', 'view user type', 'baseline context owner', 'option detail author', 'anchor child', 'tree badge directory', 'page', 'duration tooltip', 'text', 'preview component revision'];

/** Title health branch. */
export function c1449(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1374(result) + c1350(input);
}
