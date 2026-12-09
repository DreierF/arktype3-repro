import { c1216 } from './C1216.ts';

const LABELS = ['tooltip icon', 'canvas log', 'dependency', 'period spark', 'folder layout test'];

/** Range folder badge meter category component. */
export function c1284(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 20) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1216(result.slice(1))].join(' ');
}
