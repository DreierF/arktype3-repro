import { c0919 } from './C0919.ts';
import { c1050 } from './C1050.ts';

const LABELS = ['count search depth', 'warning', 'asset revision', 'child account bundle', 'marker', 'component', 'archive report document', 'range added link'];

/** Profile added card. */
export function c1108(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 37) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0919(label), c1050(label)].join(': ');
}
