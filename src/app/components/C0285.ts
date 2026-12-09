import { c0148 } from './C0148.ts';
import { c0153 } from './C0153.ts';

const LABELS = ['health duration', 'view field', 'search', 'sort document setting', 'owner', 'step', 'panel filter', 'template project style', 'message version', 'asset', 'message'];

/** Limit dialog severity. */
export function c0285(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0148(label) + c0153(input);
}
