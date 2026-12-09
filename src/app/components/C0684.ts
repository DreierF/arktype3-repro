import { c0606 } from './C0606.ts';
import { c0546 } from './C0546.ts';

const LABELS = ['panel', 'state panel', 'path', 'count menu', 'unit', 'flag version', 'plugin document folder', 'path selection build', 'session', 'log', 'rule', 'branch'];

/** Chart component branch snapshot default list tree. */
export function c0684(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 72) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0606(result), c0546(input)].join('-');
}
