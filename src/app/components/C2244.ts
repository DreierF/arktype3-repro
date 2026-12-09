import { c2182 } from './C2182.ts';
import { c2116 } from './C2116.ts';
import { c2060 } from './C2060.ts';

const LABELS = ['link', 'parent time status', 'range', 'release column context', 'document label', 'level', 'request directory', 'version', 'width name widget', 'history import', 'line change', 'flag button'];

/** Width thread limit range. */
export function c2244(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 61) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2182(label), c2116(result.slice(1)), c2060(input)].join('/');
}
