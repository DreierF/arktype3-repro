import { c0844 } from './C0844.ts';
import { c0828 } from './C0828.ts';

const LABELS = ['badge trend level', 'snapshot', 'revision', 'archive directory', 'method', 'version channel', 'hidden'];

/** Error index panel code. */
export function c1028(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 66) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0844(label), c0828(label)].join(': ');
}
