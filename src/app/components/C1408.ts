import { c1372 } from './C1372.ts';

const LABELS = ['issue', 'count', 'archive marker page', 'flag document', 'label', 'menu', 'input total sort', 'record'];

/** Target scope unit revision status name. */
export function c1408(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 74) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1372(result.slice(1))].join('/');
}
