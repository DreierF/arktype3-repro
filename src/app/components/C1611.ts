import { c1417 } from './C1417.ts';
import { c1487 } from './C1487.ts';

const LABELS = ['version', 'collapse message', 'item release', 'annotation identifier count', 'key', 'marker type preview', 'unit', 'diff module'];

/** Tag name widget. */
export function c1611(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 48 ? 'icon' : 'date';
	return label + result + c1417(result) + c1487(result);
}
