import { c1990 } from './C1990.ts';
import { c2016 } from './C2016.ts';
import { c1971 } from './C1971.ts';

const LABELS = ['task check editor', 'mode', 'meter child dialog', 'server', 'property issue', 'channel', 'loading data', 'text list revision', 'row', 'search created channel', 'content'];

/** Link icon component result field. */
export function c2112(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 66) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1990(label), c2016(result), c1971(result.slice(1))].join(' ');
}
