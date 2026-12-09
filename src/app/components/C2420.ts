import { c2285 } from './C2285.ts';

const LABELS = ['bundle', 'time', 'cache', 'index', 'mode total', 'query text setting', 'row', 'report', 'preview', 'widget', 'condition'];

/** Component date page key. */
export function c2420(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 38) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2285(result.slice(1))].join('-');
}
