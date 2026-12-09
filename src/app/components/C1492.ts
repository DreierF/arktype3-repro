import { c1380 } from './C1380.ts';
import { c1325 } from './C1325.ts';

const LABELS = ['parent', 'party menu review', 'limit meter', 'cover', 'comment folder'];

/** Result template selection. */
export function c1492(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 33) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1380(result.slice(1)), c1325(result)].join(': ');
}
