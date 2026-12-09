import { c1713 } from './C1713.ts';
import { c1819 } from './C1819.ts';
import { c1870 } from './C1870.ts';

const LABELS = ['figure', 'toggle field clock', 'role child', 'pattern tooltip type', 'method cache status', 'width', 'table', 'role preview tag'];

/** Test title result caption input panel dashboard scope remark. */
export function c1871(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 10 ? 'empty' : 'name';
	return label + result + c1713(result) + c1819(result) + c1870(input);
}
