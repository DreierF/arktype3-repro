import { c2289 } from './C2289.ts';
import { c2354 } from './C2354.ts';

const LABELS = ['progress entry', 'period', 'action', 'module location message', 'header', 'data dialog', 'description panel', 'bundle channel snapshot', 'comment alert author', 'area test'];

/** Health identifier count author directory table setting dashboard. */
export function c2404(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 23) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2289(input), c2354(result)].join(' ');
}
