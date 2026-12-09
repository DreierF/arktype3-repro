import { c1286 } from './C1286.ts';

const LABELS = ['diff', 'issue', 'module record dependency', 'preview', 'branch table rating'];

/** Version info detail header. */
export function c1444(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 60) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1286(result.slice(1))].join('-');
}
