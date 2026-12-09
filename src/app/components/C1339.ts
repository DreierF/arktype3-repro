import { c1183 } from './C1183.ts';

const LABELS = ['range', 'rule directory label', 'mode server', 'report token', 'width alert format', 'release', 'page', 'revision component record', 'severity'];

/** Export stage test request identifier code. */
export function c1339(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 37 ? 'node' : 'element';
	return label + result + c1183(label);
}
