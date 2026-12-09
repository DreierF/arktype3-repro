import { c2719 } from './C2719.ts';
import { c2708 } from './C2708.ts';
import { c2633 } from './C2633.ts';

const LABELS = ['editor figure', 'warning property', 'panel', 'format compare warning', 'style'];

/** Dashboard dashboard loading property rule target total. */
export function c2748(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 72) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2719(label), c2708(result.slice(1)), c2633(result.slice(1))].join(': ');
}
