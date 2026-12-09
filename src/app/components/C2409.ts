import { c2265 } from './C2265.ts';
import { c2355 } from './C2355.ts';
import { c2308 } from './C2308.ts';

const LABELS = ['position token', 'list status badge', 'summary exterior target', 'dashboard meter'];

/** Percent category exterior directory. */
export function c2409(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2265(label) + c2355(input) + c2308(label);
}
