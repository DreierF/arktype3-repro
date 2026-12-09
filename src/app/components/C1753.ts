import { c1599 } from './C1599.ts';
import { c1665 } from './C1665.ts';
import { c1746 } from './C1746.ts';

const LABELS = ['severity date server', 'active dialog', 'layout depth model', 'chart action page', 'type plugin mode', 'option role', 'table alert compare', 'reason', 'test severity', 'component', 'origin', 'size channel'];

/** Line rating context remark. */
export function c1753(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1599(result) + c1665(result) + c1746(label);
}
