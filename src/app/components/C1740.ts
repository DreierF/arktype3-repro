import { c1546 } from './C1546.ts';
import { c1722 } from './C1722.ts';

const LABELS = ['badge order', 'width', 'request depth', 'location origin'];

/** Path remark percent exterior spark layout header added. */
export function c1740(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 46) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1546(label), c1722(input)].join('-');
}
