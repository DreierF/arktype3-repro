import { c0697 } from './C0697.ts';
import { c0670 } from './C0670.ts';

const LABELS = ['score setting', 'change description', 'file', 'annotation', 'request date width', 'header column target', 'release'];

/** Loading archive alert result query layout severity session component. */
export function c0764(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 44) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0697(label), c0670(result.slice(1))].join('/');
}
