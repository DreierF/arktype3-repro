import { c1938 } from './C1938.ts';

const LABELS = ['expand mode dialog', 'default', 'field', 'snapshot card disabled', 'remark directory', 'element channel', 'thread trend info', 'area log', 'revision baseline meter', 'total canvas result'];

/** Collapse reason property date location. */
export function c1944(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 57) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1938(input)].join('/');
}
