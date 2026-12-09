import { c1463 } from './C1463.ts';
import { c1430 } from './C1430.ts';
import { c1389 } from './C1389.ts';

const LABELS = ['created change update', 'flag', 'profile revision', 'event step document', 'entry header', 'result search', 'mode', 'value', 'role target progress', 'format', 'reason change'];

/** Unit alert session health period. */
export function c1516(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1463(label), c1430(label), c1389(label)].join('-');
}
