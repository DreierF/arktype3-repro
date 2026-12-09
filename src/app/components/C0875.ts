import { c0696 } from './C0696.ts';
import { c0716 } from './C0716.ts';
import { c0810 } from './C0810.ts';

const LABELS = ['identifier limit', 'order', 'sort connector issue', 'scope folder pattern', 'size archive default', 'line review filter'];

/** Target depth template. */
export function c0875(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 15 ? 'review' : 'exterior';
	return label + result + c0696(result) + c0716(label) + c0810(result.slice(1));
}
