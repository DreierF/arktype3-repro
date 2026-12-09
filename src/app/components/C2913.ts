import { c2893 } from './C2893.ts';
import { c2857 } from './C2857.ts';
import { c2784 } from './C2784.ts';

const LABELS = ['loading', 'canvas log change', 'name link branch', 'hidden', 'key export', 'anchor', 'child context option', 'compare file element', 'plugin group', 'report', 'range tree', 'plugin'];

/** Date time component clock. */
export function c2913(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2893(label) + c2857(result) + c2784(result);
}
