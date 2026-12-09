import { c1356 } from './C1356.ts';
import { c1380 } from './C1380.ts';
import { c1312 } from './C1312.ts';

const LABELS = ['child entry section', 'flag description alert', 'value author origin', 'context collapse', 'folder text position', 'health', 'page log rule', 'badge connector', 'collapse chart note', 'path import'];

/** Context clock rating dependency project condition task date. */
export function c1400(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 68) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1356(input), c1380(label), c1312(input)].join(': ');
}
