import { c2845 } from './C2845.ts';
import { c2865 } from './C2865.ts';

const LABELS = ['server reason remark', 'key spark', 'release token task', 'period export', 'check', 'sort scope tooltip', 'layout', 'sort position connector', 'step', 'preview', 'comment'];

/** Entry query owner status content flag. */
export function c2896(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2845(input), c2865(result)].join('-');
}
