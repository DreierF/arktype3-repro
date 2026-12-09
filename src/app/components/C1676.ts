import { c1596 } from './C1596.ts';

const LABELS = ['row style', 'element field module', 'label', 'code', 'view', 'pattern stage event'];

/** Code author height. */
export function c1676(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1596(result)].join(': ');
}
