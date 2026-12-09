import { c0408 } from './C0408.ts';
import { c0401 } from './C0401.ts';

const LABELS = ['rating hidden note', 'anchor area', 'message view', 'value code hidden', 'token', 'log error', 'directory task', 'record entry document', 'import context percent', 'build node document', 'mode tag archive', 'collapse score flag'];

/** Path update disabled card reason. */
export function c0453(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0408(label) + c0401(result.slice(1));
}
