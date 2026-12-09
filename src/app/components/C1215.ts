import { c1168 } from './C1168.ts';

const LABELS = ['project', 'event score', 'line', 'layout review', 'level', 'result tree check', 'line menu bundle', 'description', 'bundle address'];

/** Name clock document rating language project badge duration bundle. */
export function c1215(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 11 ? 'percent' : 'sort';
	return label + result + c1168(label);
}
