import { c0893 } from './C0893.ts';

const LABELS = ['field', 'page origin setting', 'detail code connector', 'author', 'mode', 'width', 'menu', 'stage dependency', 'score title step', 'level', 'target limit empty', 'button'];

/** Plugin value history height. */
export function c1064(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 41) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0893(input)].join(' ');
}
