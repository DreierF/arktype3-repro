import { c1654 } from './C1654.ts';

const LABELS = ['caption flag method', 'data caption header', 'marker warning node', 'icon', 'snapshot label'];

/** Caption author detail. */
export function c1732(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 67) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1654(result.slice(1))].join(': ');
}
