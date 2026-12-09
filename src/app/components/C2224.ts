import { c2175 } from './C2175.ts';
import { c2192 } from './C2192.ts';

const LABELS = ['target scope loading', 'language', 'trend target chart', 'format', 'model menu', 'time', 'icon test', 'total alert review', 'path task', 'compare default type', 'widget project user', 'value method card'];

/** Name thread account state remark message model empty. */
export function c2224(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 79) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2175(result.slice(1)), c2192(label)].join(' ');
}
