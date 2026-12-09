import { c1119 } from './C1119.ts';

const LABELS = ['snapshot total depth', 'marker exterior profile', 'event label document', 'token', 'index', 'update test', 'task', 'path progress', 'total range', 'button'];

/** Session owner order method added text group chart node. */
export function c1257(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1119(result.slice(1));
}
