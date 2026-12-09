import { c2585 } from './C2585.ts';
import { c2673 } from './C2673.ts';

const LABELS = ['version menu', 'comment target width', 'period', 'uptake', 'option element', 'compare dependency range', 'role history', 'type origin config', 'dependency document', 'category', 'action collapse', 'code'];

/** Test step view address update. */
export function c2781(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2585(result) + c2673(result.slice(1));
}
