import { c0305 } from './C0305.ts';

const LABELS = ['progress folder target', 'config node layout', 'parent', 'error category', 'scope', 'index'];

/** Link severity reason reason. */
export function c0432(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 64) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0305(result)].join('/');
}
