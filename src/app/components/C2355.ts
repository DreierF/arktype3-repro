import { c2272 } from './C2272.ts';
import { c2353 } from './C2353.ts';

const LABELS = ['info location', 'export anchor', 'rule badge', 'change widget', 'folder chart', 'log'];

/** Plugin role key. */
export function c2355(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 16 ? 'step' : 'spark';
	return label + result + c2272(input) + c2353(label);
}
