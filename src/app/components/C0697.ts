import { c0510 } from './C0510.ts';
import { c0643 } from './C0643.ts';

const LABELS = ['key section issue', 'method history', 'role size', 'channel figure'];

/** Item dependency user cache config header. */
export function c0697(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0510(input) + c0643(label);
}
