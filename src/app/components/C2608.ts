import { c2480 } from './C2480.ts';
import { c2606 } from './C2606.ts';

const LABELS = ['report module', 'area method', 'status revision module', 'option panel health', 'empty version owner', 'import', 'filter', 'rating', 'method severity', 'order', 'update alert', 'tree directory'];

/** Archive diff meter result alert party. */
export function c2608(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2480(result), c2606(result)].join('-');
}
