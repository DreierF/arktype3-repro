import { c0739 } from './C0739.ts';

const LABELS = ['reason dialog release', 'state', 'source info', 'filter meter', 'account history', 'level widget', 'panel card', 'server', 'section release party'];

/** Report tag dependency. */
export function c0869(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0739(label);
}
