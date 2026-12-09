import { c2283 } from './C2283.ts';
import { c2351 } from './C2351.ts';
import { c2426 } from './C2426.ts';

const LABELS = ['setting profile content', 'percent size', 'task', 'disabled mode'];

/** Export type folder action header update plugin annotation. */
export function c2437(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2283(label) + c2351(result.slice(1)) + c2426(result.slice(1));
}
