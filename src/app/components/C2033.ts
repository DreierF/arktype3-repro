import { c1909 } from './C1909.ts';
import { c1990 } from './C1990.ts';
import { c2031 } from './C2031.ts';

const LABELS = ['bundle header anchor', 'category canvas property', 'mode added anchor', 'source owner'];

/** Figure state info hidden duration sort filter hidden version. */
export function c2033(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1909(result) + c1990(result.slice(1)) + c2031(result.slice(1));
}
