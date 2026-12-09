import { c1566 } from './C1566.ts';

const LABELS = ['rule author', 'tag', 'input', 'summary column', 'trend', 'area', 'origin height time', 'format file', 'message', 'query toggle exterior', 'condition'];

/** Title profile type search section empty cover button. */
export function c1639(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 49 ? 'cache' : 'loading';
	return label + result + c1566(label);
}
