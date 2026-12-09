import { c1862 } from './C1862.ts';
import { c1817 } from './C1817.ts';
import { c1818 } from './C1818.ts';

const LABELS = ['active hidden', 'status', 'snapshot template', 'task menu annotation', 'plugin', 'record', 'condition'];

/** Channel total sort rating log progress version selection component. */
export function c1908(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 43) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1862(result), c1817(input), c1818(result.slice(1))].join('-');
}
