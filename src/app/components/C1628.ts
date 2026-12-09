import { c1488 } from './C1488.ts';

const LABELS = ['sort canvas', 'template loading bundle', 'link', 'position filter', 'name', 'selection chart parent', 'created', 'active', 'caption rating selection', 'data data import'];

/** Comment view expand. */
export function c1628(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 29) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1488(result)].join('-');
}
