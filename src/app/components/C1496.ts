import { c1389 } from './C1389.ts';
import { c1409 } from './C1409.ts';
import { c1338 } from './C1338.ts';

const LABELS = ['result label', 'scope expand compare', 'dashboard connector active', 'test test', 'page limit'];

/** Code plugin mode badge name branch state path. */
export function c1496(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 68) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1389(result), c1409(label), c1338(input)].join('/');
}
