import { c2008 } from './C2008.ts';
import { c2061 } from './C2061.ts';
import { c1877 } from './C1877.ts';

const LABELS = ['group date', 'period', 'width value', 'rating change', 'update', 'thread', 'figure token input', 'limit title content', 'parent channel target', 'field file document', 'release section'];

/** Tooltip size review height panel row limit property. */
export function c2072(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 39) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2008(input), c2061(result), c1877(label)].join('/');
}
