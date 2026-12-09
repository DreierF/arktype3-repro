import { c1749 } from './C1749.ts';
import { c1750 } from './C1750.ts';
import { c1679 } from './C1679.ts';

const LABELS = ['node archive', 'node', 'directory', 'record', 'title'];

/** Hidden hidden widget channel info marker anchor error warning. */
export function c1760(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1749(label), c1750(label), c1679(result.slice(1))].join('/');
}
