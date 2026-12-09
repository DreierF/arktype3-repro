import { c1356 } from './C1356.ts';
import { c1400 } from './C1400.ts';

const LABELS = ['user code', 'time filter', 'parent', 'setting active filter'];

/** Rating history location location cache marker export entry. */
export function c1480(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1356(label), c1400(label)].join(' ');
}
