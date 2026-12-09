import { c1624 } from './C1624.ts';
import { c1666 } from './C1666.ts';

const LABELS = ['clock rating', 'loading rating uptake', 'name', 'disabled format uptake', 'account plugin', 'widget', 'change annotation event', 'connector directory', 'label', 'toggle', 'loading preview', 'asset identifier period'];

/** Issue method line entry config. */
export function c1780(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1624(input), c1666(input)].join('/');
}
