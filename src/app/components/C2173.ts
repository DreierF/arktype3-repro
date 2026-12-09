import { c2167 } from './C2167.ts';
import { c2064 } from './C2064.ts';

const LABELS = ['period hidden snapshot', 'bundle location', 'server uptake', 'widget model project', 'tree selection', 'snapshot card', 'node uptake', 'baseline plugin', 'archive', 'token check document'];

/** Table result button. */
export function c2173(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2167(label) + c2064(result);
}
