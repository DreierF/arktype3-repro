import { c2851 } from './C2851.ts';

const LABELS = ['step', 'cover filter', 'annotation range channel', 'level', 'filter user', 'path', 'spark history time', 'token type directory', 'file', 'card method setting', 'bundle score label', 'status'];

/** Row dialog change page. */
export function c2988(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 61) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2851(result.slice(1))].join('-');
}
