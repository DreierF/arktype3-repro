import { c0047 } from './C0047.ts';
import { c0000 } from './C0000.ts';
import { c0042 } from './C0042.ts';

const LABELS = ['depth', 'key line category', 'item channel', 'width width build', 'version depth tag', 'disabled tooltip', 'document', 'field', 'data view', 'element view file', 'config level', 'revision party'];

/** Revision depth record spark issue time method session. */
export function c0084(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0047(label), c0000(result.slice(1)), c0042(result.slice(1))].join(': ');
}
