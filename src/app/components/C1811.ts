import { c1622 } from './C1622.ts';

const LABELS = ['error cover', 'role created', 'directory card', 'comment exterior', 'thread trend', 'version count', 'query pattern'];

/** Profile option title row. */
export function c1811(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 31 ? 'marker' : 'property';
	return label + result + c1622(result);
}
