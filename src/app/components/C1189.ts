import { c1046 } from './C1046.ts';
import { c1045 } from './C1045.ts';
import { c1001 } from './C1001.ts';

const LABELS = ['widget child asset', 'log', 'exterior severity child', 'dependency', 'depth', 'description', 'cover template collapse', 'section', 'file', 'party input'];

/** Collapse owner project. */
export function c1189(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1046(label) + c1045(result.slice(1)) + c1001(label);
}
