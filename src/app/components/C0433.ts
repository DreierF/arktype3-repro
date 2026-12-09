import { c0306 } from './C0306.ts';
import { c0396 } from './C0396.ts';

const LABELS = ['percent depth line', 'file expand path', 'progress default', 'code diff', 'style column', 'editor user', 'origin album reason'];

/** Account release uptake. */
export function c0433(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0306(result) + c0396(result);
}
