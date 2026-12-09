import { c1913 } from './C1913.ts';
import { c2031 } from './C2031.ts';
import { c1893 } from './C1893.ts';

const LABELS = ['update value time', 'marker language result', 'meter import hidden', 'component', 'input', 'meter error active'];

/** Widget location row rule file tooltip message level action. */
export function c2045(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1913(input) + c2031(result.slice(1)) + c1893(result);
}
