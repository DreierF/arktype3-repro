import { c1979 } from './C1979.ts';
import { c2057 } from './C2057.ts';
import { c2013 } from './C2013.ts';

const LABELS = ['header badge', 'position', 'plugin context config', 'width release', 'reason size key', 'update disabled'];

/** Token parent dashboard cover asset rule remark. */
export function c2096(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 62) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1979(result.slice(1)), c2057(result), c2013(input)].join(': ');
}
