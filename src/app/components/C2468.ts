import { c2345 } from './C2345.ts';

const LABELS = ['result', 'task', 'marker anchor created', 'log property', 'total plugin', 'result origin model', 'snapshot unit channel', 'position title flag', 'area identifier', 'branch'];

/** Result task exterior warning. */
export function c2468(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 64) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2345(label)].join('-');
}
