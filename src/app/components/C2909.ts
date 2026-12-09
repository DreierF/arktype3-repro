import { c2825 } from './C2825.ts';
import { c2863 } from './C2863.ts';

const LABELS = ['pattern level name', 'channel', 'branch folder album', 'file', 'link alert option', 'change button file', 'hidden index path', 'range'];

/** Party baseline check. */
export function c2909(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2825(result) + c2863(input);
}
