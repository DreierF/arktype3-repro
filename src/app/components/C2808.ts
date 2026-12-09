import { c2719 } from './C2719.ts';
import { c2724 } from './C2724.ts';

const LABELS = ['error style', 'state', 'owner', 'plugin default', 'data percent progress', 'account', 'unit alert entry', 'option asset index', 'meter unit version'];

/** Collapse item note owner. */
export function c2808(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2719(label), c2724(input)].join(': ');
}
