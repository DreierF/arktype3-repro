import { c1161 } from './C1161.ts';
import { c1052 } from './C1052.ts';
import { c1239 } from './C1239.ts';

const LABELS = ['height comment', 'child issue release', 'report user', 'cover', 'action', 'card header', 'setting', 'author score author', 'cover', 'alert', 'dialog height'];

/** Method pattern compare button error token time. */
export function c1244(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 31) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1161(input), c1052(result), c1239(label)].join(': ');
}
