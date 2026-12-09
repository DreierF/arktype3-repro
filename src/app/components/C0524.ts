import { c0441 } from './C0441.ts';

const LABELS = ['context code', 'text change flag', 'folder search reason', 'channel report layout'];

/** File stage widget. */
export function c0524(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 79) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0441(result)].join(' ');
}
