import { c0125 } from './C0125.ts';
import { c0156 } from './C0156.ts';
import { c0103 } from './C0103.ts';

const LABELS = ['location context', 'setting error child', 'element field query', 'option tree', 'annotation layout added', 'issue archive view', 'figure level', 'note period', 'count severity preview', 'meter created'];

/** Event dashboard tag title option. */
export function c0236(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 52) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0125(result.slice(1)), c0156(result), c0103(label)].join('/');
}
