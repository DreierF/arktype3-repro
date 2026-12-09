import { c2497 } from './C2497.ts';
import { c2370 } from './C2370.ts';
import { c2348 } from './C2348.ts';

const LABELS = ['condition position role', 'role channel model', 'canvas', 'export model description', 'rule width property', 'revision type', 'entry directory tree', 'log model session', 'rating'];

/** Scope empty revision health tag model depth section. */
export function c2500(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2497(input), c2370(result), c2348(result.slice(1))].join(' ');
}
