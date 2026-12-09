import { c1137 } from './C1137.ts';
import { c1235 } from './C1235.ts';
import { c1201 } from './C1201.ts';

const LABELS = ['search', 'clock', 'entry count rule', 'chart', 'config', 'target server', 'remark', 'status column', 'view added clock', 'language', 'action'];

/** Note profile anchor. */
export function c1269(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1137(label) + c1235(result.slice(1)) + c1201(label);
}
