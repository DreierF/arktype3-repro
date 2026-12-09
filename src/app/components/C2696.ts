import { c2505 } from './C2505.ts';

const LABELS = ['config', 'canvas level', 'origin', 'review empty channel', 'format', 'created', 'check option selection', 'canvas stage parent', 'tag remark'];

/** Spark cover widget author loading. */
export function c2696(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 30) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2505(input)].join(': ');
}
