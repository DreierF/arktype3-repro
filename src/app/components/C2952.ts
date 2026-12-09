import { c2780 } from './C2780.ts';

const LABELS = ['caption selection', 'group query time', 'period', 'target', 'comment plugin identifier', 'search state', 'added party', 'level cache', 'author'];

/** Document owner mode task. */
export function c2952(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 73) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2780(label)].join('/');
}
