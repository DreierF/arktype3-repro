import { c0126 } from './C0126.ts';
import { c0050 } from './C0050.ts';

const LABELS = ['group', 'order cover party', 'chart pattern target', 'cache', 'time history'];

/** Address node group tag file. */
export function c0136(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0126(result), c0050(label)].join(': ');
}
