import { c1305 } from './C1305.ts';

const LABELS = ['plugin parent', 'connector clock', 'range selection trend', 'toggle template', 'section', 'project'];

/** History summary compare search. */
export function c1476(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 27) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1305(label)].join('-');
}
