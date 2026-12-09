import { c2889 } from './C2889.ts';
import { c2822 } from './C2822.ts';
import { c2883 } from './C2883.ts';

const LABELS = ['column', 'key rule', 'comment label canvas', 'line', 'duration limit', 'baseline', 'limit', 'author option', 'remark search expand'];

/** Address section figure page. */
export function c2939(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 33 ? 'label' : 'position';
	return label + result + c2889(result.slice(1)) + c2822(label) + c2883(label);
}
