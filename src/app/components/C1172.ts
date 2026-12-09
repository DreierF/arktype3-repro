import { c1022 } from './C1022.ts';
import { c1144 } from './C1144.ts';

const LABELS = ['date reason', 'element', 'text event view', 'progress menu rule', 'health baseline canvas', 'unit', 'info', 'config reason', 'spark', 'code', 'section session dashboard'];

/** Line snapshot message compare asset header editor title version. */
export function c1172(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 41) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1022(result.slice(1)), c1144(result.slice(1))].join('-');
}
