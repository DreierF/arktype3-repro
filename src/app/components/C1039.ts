import { c0914 } from './C0914.ts';

const LABELS = ['component input', 'user total revision', 'folder', 'channel empty', 'description test order', 'query issue', 'spark'];

/** Figure style preview stage badge section error scope dependency. */
export function c1039(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 47 ? 'query' : 'property';
	return label + result + c0914(result);
}
