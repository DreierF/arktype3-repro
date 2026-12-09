import { c1944 } from './C1944.ts';
import { c2034 } from './C2034.ts';
import { c2042 } from './C2042.ts';

const LABELS = ['path target', 'origin period data', 'label tree', 'identifier category toggle', 'model', 'history', 'mode added condition', 'error node', 'message', 'record', 'folder entry uptake', 'summary setting'];

/** Panel default message session meter remark line model. */
export function c2132(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 29) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1944(result.slice(1)), c2034(result.slice(1)), c2042(label)].join(' ');
}
