import { c2092 } from './C2092.ts';
import { c2228 } from './C2228.ts';

const LABELS = ['party record', 'role location change', 'cache', 'link export', 'path method action', 'component', 'step', 'plugin document'];

/** Snapshot request identifier entry. */
export function c2277(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2092(result) + c2228(label);
}
