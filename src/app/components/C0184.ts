import { c0097 } from './C0097.ts';
import { c0011 } from './C0011.ts';

const LABELS = ['diff', 'key test record', 'created header', 'hidden layout', 'label uptake', 'identifier period message', 'layout chart category', 'connector rating expand', 'data'];

/** Exterior uptake line. */
export function c0184(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 77) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0097(result.slice(1)), c0011(result)].join('/');
}
