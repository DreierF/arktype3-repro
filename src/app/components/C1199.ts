import { c1059 } from './C1059.ts';

const LABELS = ['remark', 'element', 'summary session', 'compare flag', 'step', 'action directory', 'caption method link', 'reason stage', 'identifier', 'message clock rating', 'button', 'branch session'];

/** Node document tooltip config component owner issue. */
export function c1199(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 30 ? 'archive' : 'total';
	return label + result + c1059(input);
}
