import { c1425 } from './C1425.ts';
import { c1356 } from './C1356.ts';

const LABELS = ['album', 'step entry panel', 'order preview disabled', 'entry', 'release directory editor', 'request revision diff', 'update error uptake'];

/** View thread figure template profile. */
export function c1493(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1425(result.slice(1)) + c1356(result);
}
