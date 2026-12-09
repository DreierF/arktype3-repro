import { c2497 } from './C2497.ts';
import { c2498 } from './C2498.ts';

const LABELS = ['note log', 'period project expand', 'review search empty', 'location account code', 'origin child key', 'role condition', 'cover type', 'level update', 'check category import', 'cache token', 'position'];

/** Stage child remark state snapshot scope change. */
export function c2600(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 58) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2497(result.slice(1)), c2498(result)].join(' ');
}
