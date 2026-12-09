import { c2569 } from './C2569.ts';
import { c2501 } from './C2501.ts';

const LABELS = ['channel template', 'node module', 'score sort', 'view document condition', 'step', 'card change option', 'severity range', 'origin result badge', 'width', 'request table size', 'record path option'];

/** Folder account log created widget severity. */
export function c2667(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 34 ? 'section' : 'title';
	return label + result + c2569(result) + c2501(result.slice(1));
}
