import { c0814 } from './C0814.ts';

const LABELS = ['connector', 'name meter', 'range owner', 'revision identifier record', 'loading', 'document page', 'collapse step', 'comment item', 'score height', 'location summary section', 'data account link'];

/** Request input rating connector. */
export function c0824(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 30) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0814(label)].join(' ');
}
