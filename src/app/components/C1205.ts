import { c1128 } from './C1128.ts';
import { c1078 } from './C1078.ts';
import { c1164 } from './C1164.ts';

const LABELS = ['button target card', 'figure preview', 'created role', 'selection marker', 'line health', 'title', 'clock category dependency', 'role score query'];

/** Channel marker selection. */
export function c1205(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1128(result.slice(1)) + c1078(label) + c1164(result.slice(1));
}
