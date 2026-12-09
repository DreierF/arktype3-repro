import { c1235 } from './C1235.ts';
import { c1141 } from './C1141.ts';
import { c1269 } from './C1269.ts';

const LABELS = ['alert', 'item info key', 'property', 'view', 'health limit flag', 'update element reason', 'party button', 'caption directory', 'error'];

/** Note plugin cover. */
export function c1274(input: string): string {
	const config = { title: 'Table time chart filter size.', count: 43, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Count trend panel duration hidden.';
	}
	return [label, result, c1235(input), c1141(result.slice(1)), c1269(input)].join(' ');
}
