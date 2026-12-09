import { c2811 } from './C2811.ts';
import { c2825 } from './C2825.ts';
import { c2889 } from './C2889.ts';

const LABELS = ['default snapshot entry', 'account order annotation', 'revision update row', 'score flag selection', 'property title setting', 'index count count', 'connector', 'info entry severity', 'origin author', 'account party list'];

/** Panel dashboard status item item. */
export function c2900(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 45) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2811(label), c2825(input), c2889(label)].join('/');
}
