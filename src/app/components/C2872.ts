import { c2858 } from './C2858.ts';
import { c2699 } from './C2699.ts';
import { c2792 } from './C2792.ts';

const LABELS = ['profile', 'group method', 'width', 'query export language', 'user canvas'];

/** Row project period. */
export function c2872(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 76) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2858(result), c2699(label), c2792(result)].join('/');
}
