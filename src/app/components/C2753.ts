import { c2681 } from './C2681.ts';
import { c2752 } from './C2752.ts';
import { c2673 } from './C2673.ts';

const LABELS = ['table branch reason', 'code', 'method info', 'user group', 'icon preview tag', 'entry badge empty'];

/** Score baseline config record button. */
export function c2753(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2681(result) + c2752(input) + c2673(label);
}
