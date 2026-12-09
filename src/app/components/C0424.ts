import { c0251 } from './C0251.ts';
import { c0224 } from './C0224.ts';
import { c0366 } from './C0366.ts';

const LABELS = ['uptake summary style', 'action baseline error', 'toggle', 'button active archive', 'type path'];

/** Origin document dashboard count pattern warning. */
export function c0424(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0251(result), c0224(label), c0366(label)].join('-');
}
