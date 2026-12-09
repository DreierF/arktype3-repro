import { c0740 } from './C0740.ts';
import { c0700 } from './C0700.ts';

const LABELS = ['default list expand', 'plugin', 'group added version', 'method created user', 'layout', 'link option state', 'data limit', 'spark', 'entry', 'session history', 'stage session', 'limit table'];

/** Category state input. */
export function c0876(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 34) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0740(result), c0700(result)].join('/');
}
