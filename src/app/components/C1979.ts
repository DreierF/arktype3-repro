import { c1789 } from './C1789.ts';
import { c1926 } from './C1926.ts';

const LABELS = ['note', 'title', 'depth loading method', 'caption origin page', 'empty', 'menu', 'empty clock health', 'account'];

/** Import text sort user connector. */
export function c1979(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 25 ? 'widget' : 'party';
	return label + result + c1789(label) + c1926(label);
}
