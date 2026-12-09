import { c2802 } from './C2802.ts';

const LABELS = ['active location', 'value title', 'data filter input', 'rule snapshot'];

/** Step percent component plugin badge layout. */
export function c2875(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 32 ? 'item' : 'type';
	return label + result + c2802(result);
}
