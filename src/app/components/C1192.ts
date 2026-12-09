import { c1183 } from './C1183.ts';
import { c1139 } from './C1139.ts';
import { c1066 } from './C1066.ts';

const LABELS = ['snapshot identifier', 'branch', 'reason', 'flag author expand', 'option identifier', 'group', 'reason', 'range origin selection', 'snapshot source', 'bundle panel', 'import content', 'user context'];

/** Spark tooltip identifier. */
export function c1192(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1183(label), c1139(result.slice(1)), c1066(result)].join(' ');
}
