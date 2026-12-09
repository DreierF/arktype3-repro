import { c2137 } from './C2137.ts';
import { c2101 } from './C2101.ts';

const LABELS = ['added', 'area', 'dashboard', 'component', 'dialog disabled', 'bundle disabled profile', 'depth'];

/** Mode snapshot group. */
export function c2156(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2137(result), c2101(result.slice(1))].join('-');
}
