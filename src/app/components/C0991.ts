import { c0800 } from './C0800.ts';
import { c0914 } from './C0914.ts';

const LABELS = ['action tag pattern', 'directory asset search', 'size alert table', 'test', 'component', 'button format'];

/** Template build asset. */
export function c0991(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 31 ? 'rule' : 'export';
	return label + result + c0800(label) + c0914(result);
}
