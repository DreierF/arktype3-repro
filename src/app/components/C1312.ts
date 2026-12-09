import { c1287 } from './C1287.ts';
import { c1201 } from './C1201.ts';

const LABELS = ['thread request', 'progress element percent', 'module', 'time state', 'issue'];

/** Session description data compare title. */
export function c1312(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 64) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1287(input), c1201(input)].join('-');
}
