import { c1174 } from './C1174.ts';
import { c1078 } from './C1078.ts';
import { c1119 } from './C1119.ts';

const LABELS = ['tag code order', 'parent', 'figure detail', 'note owner order', 'range dialog', 'spark', 'page', 'release', 'added model button', 'item', 'node', 'baseline diff'];

/** Dialog period link party page menu search. */
export function c1276(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1174(result), c1078(label), c1119(result)].join('-');
}
