import { c0867 } from './C0867.ts';

const LABELS = ['selection page state', 'location percent search', 'line index', 'column key limit', 'default', 'check data', 'note annotation anchor', 'export remark flag'];

/** Token tree editor folder caption figure directory. */
export function c1043(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 21 ? 'column' : 'node';
	return label + result + c0867(label);
}
