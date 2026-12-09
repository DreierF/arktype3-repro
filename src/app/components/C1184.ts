import { c1033 } from './C1033.ts';

const LABELS = ['change level revision', 'reason', 'parent icon', 'remark method file', 'property', 'project row record', 'value trend', 'unit album project', 'active preview baseline', 'table order sort', 'field', 'title limit column'];

/** Row snapshot trend module element created type. */
export function c1184(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 67) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1033(label)].join('/');
}
