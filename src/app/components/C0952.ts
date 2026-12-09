import { c0794 } from './C0794.ts';
import { c0859 } from './C0859.ts';
import { c0803 } from './C0803.ts';

const LABELS = ['channel total', 'width asset', 'child card', 'import column limit', 'document', 'active size setting', 'date period'];

/** Origin style setting chart build. */
export function c0952(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0794(result.slice(1)), c0859(result.slice(1)), c0803(result.slice(1))].join(' ');
}
