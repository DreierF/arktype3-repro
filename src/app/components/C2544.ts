import { c2357 } from './C2357.ts';

const LABELS = ['module error change', 'marker', 'thread format group', 'model target', 'layout info', 'method', 'remark', 'added language', 'style', 'tree snapshot link', 'created location check', 'area task'];

/** Period marker record diff type archive index context badge. */
export function c2544(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 58) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2357(result.slice(1))].join(': ');
}
