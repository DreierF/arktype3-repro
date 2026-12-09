import { c0016 } from './C0016.ts';

const LABELS = ['author element', 'severity count page', 'flag label list', 'status setting', 'build archive revision', 'view page collapse', 'size', 'report card', 'layout baseline', 'report'];

/** Area range file name bundle loading date. */
export function c0053(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0016(input);
}
