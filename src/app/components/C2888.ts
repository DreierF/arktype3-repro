import { c2852 } from './C2852.ts';

const LABELS = ['pattern identifier', 'search depth content', 'baseline dependency folder', 'cover', 'origin', 'tag total chart', 'language channel dialog', 'size group', 'input'];

/** Archive change cover update status request author. */
export function c2888(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2852(input)].join('-');
}
