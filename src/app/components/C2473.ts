import { c2437 } from './C2437.ts';
import { c2470 } from './C2470.ts';
import { c2401 } from './C2401.ts';

const LABELS = ['caption', 'style filter config', 'order', 'error unit area', 'folder release', 'release query', 'bundle'];

/** Trend total alert figure origin role. */
export function c2473(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2437(label) + c2470(result) + c2401(label);
}
