import { c2520 } from './C2520.ts';
import { c2505 } from './C2505.ts';

const LABELS = ['query', 'option', 'session figure', 'position plugin status', 'view dependency', 'query', 'spark file', 'empty', 'template', 'clock', 'depth element', 'icon meter'];

/** List search location. */
export function c2568(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2520(result), c2505(result)].join('-');
}
