import { c0649 } from './C0649.ts';
import { c0621 } from './C0621.ts';

const LABELS = ['chart profile stage', 'test connector owner', 'channel', 'category', 'template remark target', 'directory count', 'element', 'task hidden', 'folder entry error'];

/** Source title menu compare input row description selection comment. */
export function c0689(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0649(result) + c0621(result);
}
