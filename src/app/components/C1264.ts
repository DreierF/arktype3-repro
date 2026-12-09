import { c1254 } from './C1254.ts';
import { c1128 } from './C1128.ts';
import { c1078 } from './C1078.ts';

const LABELS = ['record', 'target path', 'remark', 'child', 'loading description column', 'card', 'view annotation', 'format note', 'collapse scope entry', 'active mode project', 'snapshot profile'];

/** Warning request identifier card template. */
export function c1264(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 72) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1254(label), c1128(result.slice(1)), c1078(input)].join(' ');
}
