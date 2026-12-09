import { c0283 } from './C0283.ts';

const LABELS = ['default profile expand', 'origin data', 'trend', 'step server', 'document album', 'build default'];

/** Area warning unit request. */
export function c0364(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 78) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0283(result)].join('-');
}
