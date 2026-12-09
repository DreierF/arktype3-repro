import { c0096 } from './C0096.ts';
import { c0103 } from './C0103.ts';

const LABELS = ['album connector server', 'property view', 'group', 'icon badge log'];

/** Date created card server. */
export function c0171(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 20 ? 'version' : 'value';
	return label + result + c0096(label) + c0103(result.slice(1));
}
