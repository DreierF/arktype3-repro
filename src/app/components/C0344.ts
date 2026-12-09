import { c0252 } from './C0252.ts';
import { c0320 } from './C0320.ts';
import { c0266 } from './C0266.ts';

const LABELS = ['caption exterior tag', 'added branch', 'profile child text', 'date added', 'text time reason'];

/** Hidden role sort description area channel info. */
export function c0344(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 47) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0252(label), c0320(input), c0266(input)].join(': ');
}
