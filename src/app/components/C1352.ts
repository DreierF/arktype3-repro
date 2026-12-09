import { c1242 } from './C1242.ts';
import { c1343 } from './C1343.ts';
import { c1214 } from './C1214.ts';

const LABELS = ['view progress', 'directory name', 'plugin marker review', 'document folder query'];

/** Tag snapshot snapshot branch result compare count tag. */
export function c1352(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1242(input), c1343(input), c1214(result)].join('-');
}
