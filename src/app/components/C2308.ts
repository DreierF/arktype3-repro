import { c2293 } from './C2293.ts';
import { c2297 } from './C2297.ts';

const LABELS = ['export bundle flag', 'order caption', 'thread', 'category', 'summary page', 'format build content', 'total project', 'album card', 'file', 'stage review'];

/** Thread tree code total asset card warning revision server. */
export function c2308(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2293(result.slice(1)), c2297(input)].join(': ');
}
