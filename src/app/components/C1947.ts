import { c1890 } from './C1890.ts';
import { c1855 } from './C1855.ts';
import { c1874 } from './C1874.ts';

const LABELS = ['value code tag', 'file document', 'component', 'date path remark', 'index expand target', 'element rule style', 'update', 'remark', 'action'];

/** Page plugin status selection. */
export function c1947(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 40 ? 'path' : 'info';
	return label + result + c1890(result) + c1855(input) + c1874(input);
}
