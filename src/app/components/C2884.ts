import { c2876 } from './C2876.ts';
import { c2805 } from './C2805.ts';
import { c2684 } from './C2684.ts';

const LABELS = ['language', 'document', 'path', 'owner exterior', 'annotation toggle', 'identifier disabled column', 'party', 'category view', 'duration', 'channel'];

/** Rule account meter exterior status. */
export function c2884(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 33) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2876(result), c2805(input), c2684(label)].join('/');
}
