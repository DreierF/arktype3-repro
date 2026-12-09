import { c2810 } from './C2810.ts';
import { c2830 } from './C2830.ts';

const LABELS = ['uptake', 'setting change task', 'dashboard column', 'dashboard severity diff'];

/** Empty connector model annotation preview style location request. */
export function c2960(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 63) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2810(input), c2830(input)].join(' ');
}
