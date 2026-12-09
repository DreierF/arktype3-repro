import { c0000 } from './C0000.ts';
import { c0016 } from './C0016.ts';

const LABELS = ['parent event', 'setting review', 'empty compare cache', 'count section', 'page total', 'revision disabled', 'area', 'section', 'annotation', 'disabled', 'issue button', 'uptake level language'];

/** Branch album condition result. */
export function c0028(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 80) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0000(input), c0016(result)].join(' ');
}
