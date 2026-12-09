import { c0587 } from './C0587.ts';
import { c0682 } from './C0682.ts';
import { c0617 } from './C0617.ts';

const LABELS = ['column', 'state area limit', 'module', 'card', 'archive data', 'language', 'party event release', 'compare', 'token', 'added path request', 'annotation section'];

/** Content warning summary option time. */
export function c0765(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0587(result.slice(1)) + c0682(label) + c0617(input);
}
