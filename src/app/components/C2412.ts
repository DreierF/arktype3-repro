import { c2221 } from './C2221.ts';
import { c2313 } from './C2313.ts';
import { c2332 } from './C2332.ts';

const LABELS = ['editor revision time', 'total', 'text query', 'line', 'info anchor user', 'remark active', 'branch', 'clock', 'target title'];

/** Log user snapshot. */
export function c2412(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 69) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2221(input), c2313(label), c2332(result)].join('/');
}
