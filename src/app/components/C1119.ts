import { c1058 } from './C1058.ts';
import { c0983 } from './C0983.ts';

const LABELS = ['size', 'search', 'cache flag filter', 'message session', 'view', 'property added comment', 'empty property', 'badge identifier', 'tooltip', 'caption project', 'album project'];

/** Setting connector info tooltip. */
export function c1119(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 34 ? 'value' : 'context';
	return label + result + c1058(label) + c0983(label);
}
