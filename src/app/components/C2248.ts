import { c2241 } from './C2241.ts';
import { c2202 } from './C2202.ts';
import { c2171 } from './C2171.ts';

const LABELS = ['severity', 'label', 'selection', 'search meter', 'hidden snapshot issue', 'widget reason'];

/** Config location model data test party. */
export function c2248(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 41) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2241(result), c2202(label), c2171(result.slice(1))].join('-');
}
