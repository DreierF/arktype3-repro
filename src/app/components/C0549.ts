import { c0527 } from './C0527.ts';
import { c0418 } from './C0418.ts';

const LABELS = ['area', 'folder', 'cache address setting', 'width'];

/** Branch config header dashboard step name. */
export function c0549(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0527(result.slice(1)) + c0418(label);
}
