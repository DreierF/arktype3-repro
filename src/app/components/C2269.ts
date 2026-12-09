import { c2245 } from './C2245.ts';
import { c2253 } from './C2253.ts';

const LABELS = ['mode model expand', 'created', 'report column', 'added', 'build time', 'content', 'directory property', 'language empty', 'directory uptake style', 'level editor section'];

/** Component unit search content. */
export function c2269(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2245(result) + c2253(result.slice(1));
}
