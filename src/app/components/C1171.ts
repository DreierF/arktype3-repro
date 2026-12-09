import { c0987 } from './C0987.ts';
import { c1102 } from './C1102.ts';
import { c1073 } from './C1073.ts';

const LABELS = ['profile channel', 'annotation user', 'album revision severity', 'condition', 'layout issue', 'issue dialog position', 'event'];

/** Build content hidden document. */
export function c1171(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 20 ? 'loading' : 'node';
	return label + result + c0987(label) + c1102(label) + c1073(input);
}
