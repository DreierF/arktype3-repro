import { c2004 } from './C2004.ts';
import { c1961 } from './C1961.ts';
import { c1917 } from './C1917.ts';

const LABELS = ['page key', 'option width test', 'snapshot query', 'cache node date', 'target', 'meter meter query'];

/** Report step trend header chart version. */
export function c2016(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 70) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2004(input), c1961(result), c1917(input)].join('/');
}
