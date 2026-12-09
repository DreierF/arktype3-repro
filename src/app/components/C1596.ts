import { c1567 } from './C1567.ts';
import { c1595 } from './C1595.ts';

const LABELS = ['party item column', 'area progress element', 'event', 'module', 'height title', 'default input', 'count', 'role data unit'];

/** Preview history version empty. */
export function c1596(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 31) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1567(result), c1595(result)].join(': ');
}
