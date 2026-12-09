import { c0496 } from './C0496.ts';
import { c0495 } from './C0495.ts';

const LABELS = ['date date cache', 'profile', 'reason', 'import token page', 'input', 'config disabled header', 'update text channel'];

/** Content node condition import row report canvas. */
export function c0624(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0496(input), c0495(label)].join(' ');
}
