import { c1428 } from './C1428.ts';
import { c1426 } from './C1426.ts';

const LABELS = ['annotation row', 'config limit', 'widget', 'message marker page', 'disabled', 'unit chart uptake', 'build'];

/** Profile connector duration log tooltip. */
export function c1532(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1428(input), c1426(label)].join('-');
}
