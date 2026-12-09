import { c1004 } from './C1004.ts';
import { c1026 } from './C1026.ts';

const LABELS = ['size', 'info', 'code server', 'baseline width', 'build content disabled', 'added value target', 'profile range label', 'annotation'];

/** Health severity option line dependency total cover connector style. */
export function c1056(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 63) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1004(result.slice(1)), c1026(result)].join('/');
}
