import { c1018 } from './C1018.ts';

const LABELS = ['index', 'review size', 'toggle group history', 'mode', 'action', 'unit key plugin', 'account table style', 'result update', 'total text', 'loading'];

/** Link flag review position depth. */
export function c1160(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 33) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1018(label)].join('/');
}
