import { c0604 } from './C0604.ts';
import { c0488 } from './C0488.ts';
import { c0466 } from './C0466.ts';

const LABELS = ['update height input', 'update tree action', 'model period', 'asset identifier', 'position', 'meter sort limit', 'description empty export', 'party note'];

/** Property status role position. */
export function c0616(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 39) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0604(result.slice(1)), c0488(input), c0466(result.slice(1))].join(': ');
}
