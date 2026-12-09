import { c2743 } from './C2743.ts';
import { c2725 } from './C2725.ts';

const LABELS = ['message style', 'caption card group', 'option config default', 'row language', 'state summary version'];

/** Created label title spark element. */
export function c2912(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 50) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2743(result.slice(1)), c2725(result.slice(1))].join('-');
}
