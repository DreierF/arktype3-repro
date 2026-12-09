import { c1317 } from './C1317.ts';
import { c1291 } from './C1291.ts';

const LABELS = ['index label', 'code issue', 'module', 'size empty request', 'disabled', 'loading error album', 'code expand', 'search', 'step badge summary'];

/** Severity menu page caption component. */
export function c1385(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1317(label) + c1291(result.slice(1));
}
