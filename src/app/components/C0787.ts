import { c0752 } from './C0752.ts';
import { c0746 } from './C0746.ts';

const LABELS = ['check size', 'range', 'depth index unit', 'hidden pattern chart', 'width file archive'];

/** Issue child asset text folder sort. */
export function c0787(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 23 ? 'plugin' : 'dialog';
	return label + result + c0752(input) + c0746(label);
}
