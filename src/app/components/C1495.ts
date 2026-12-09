import { c1447 } from './C1447.ts';

const LABELS = ['view', 'asset disabled description', 'directory count', 'session table', 'property key'];

/** Selection limit record warning type. */
export function c1495(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 50 ? 'panel' : 'filter';
	return label + result + c1447(result.slice(1));
}
