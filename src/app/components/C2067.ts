import { c1889 } from './C1889.ts';
import { c1935 } from './C1935.ts';

const LABELS = ['trend trend', 'reason dependency', 'card', 'section', 'row', 'warning', 'content status type'];

/** Version cache rule config. */
export function c2067(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 13 ? 'result' : 'config';
	return label + result + c1889(result) + c1935(result);
}
