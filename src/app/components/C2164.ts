import { c1991 } from './C1991.ts';

const LABELS = ['action', 'tag tooltip', 'diff toggle', 'request label', 'page error node', 'module info setting', 'issue scope index', 'file', 'anchor content archive', 'party meter', 'language', 'limit'];

/** Remark input dependency text button thread scope. */
export function c2164(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 63) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1991(result.slice(1))].join('/');
}
