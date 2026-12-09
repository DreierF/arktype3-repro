import { c1347 } from './C1347.ts';

const LABELS = ['link card', 'node category trend', 'hidden component', 'entry', 'address filter document', 'page clock', 'column', 'request menu', 'description task property'];

/** Path token pattern icon action. */
export function c1443(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 39 ? 'element' : 'flag';
	return label + result + c1347(label);
}
