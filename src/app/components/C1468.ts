import { c1426 } from './C1426.ts';
import { c1458 } from './C1458.ts';

const LABELS = ['album context', 'version unit', 'rating', 'child progress editor', 'report line', 'record', 'album panel'];

/** Tooltip view status clock asset server module report group. */
export function c1468(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1426(label), c1458(label)].join('/');
}
