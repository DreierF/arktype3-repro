import { c1940 } from './C1940.ts';
import { c1775 } from './C1775.ts';

const LABELS = ['state', 'location annotation', 'token order', 'party album', 'rating', 'address'];

/** Log hidden uptake update. */
export function c1952(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 37) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1940(label), c1775(result)].join('/');
}
