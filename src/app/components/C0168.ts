import { c0005 } from './C0005.ts';
import { c0164 } from './C0164.ts';
import { c0027 } from './C0027.ts';

const LABELS = ['toggle', 'button', 'parent bundle', 'title column address', 'label thread caption', 'stage preview marker', 'mode link level', 'preview', 'element project', 'disabled', 'table config format', 'trend archive health'];

/** Anchor role line. */
export function c0168(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0005(label), c0164(result), c0027(result.slice(1))].join('-');
}
