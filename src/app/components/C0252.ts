import { c0133 } from './C0133.ts';
import { c0127 } from './C0127.ts';

const LABELS = ['dependency', 'method', 'method', 'annotation error', 'content', 'style remark content', 'record', 'release health version', 'area active', 'caption review'];

/** Step status section. */
export function c0252(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 68) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0133(input), c0127(input)].join('-');
}
