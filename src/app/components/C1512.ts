import { c1327 } from './C1327.ts';
import { c1431 } from './C1431.ts';
import { c1491 } from './C1491.ts';

const LABELS = ['value', 'canvas severity mode', 'method', 'scope severity', 'record', 'type property header', 'remark', 'button plugin warning', 'height location warning', 'spark preview method', 'dependency step'];

/** User page remark view child severity user. */
export function c1512(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1327(result), c1431(result.slice(1)), c1491(label)].join('-');
}
