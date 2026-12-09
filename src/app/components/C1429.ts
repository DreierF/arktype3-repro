import { c1300 } from './C1300.ts';
import { c1291 } from './C1291.ts';
import { c1417 } from './C1417.ts';

const LABELS = ['added remark', 'revision import', 'token order percent', 'collapse', 'note line log', 'area tag folder', 'sort record', 'filter scope'];

/** Tooltip item request height time. */
export function c1429(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1300(input) + c1291(result.slice(1)) + c1417(input);
}
