import { c2038 } from './C2038.ts';
import { c2178 } from './C2178.ts';
import { c2008 } from './C2008.ts';

const LABELS = ['detail disabled', 'collapse setting', 'scope category', 'position score', 'source target party', 'model', 'release', 'hidden', 'context percent filter', 'detail', 'setting severity', 'editor clock archive'];

/** Role source diff export chart unit annotation code report. */
export function c2188(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 77) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2038(label), c2178(result), c2008(result)].join('/');
}
