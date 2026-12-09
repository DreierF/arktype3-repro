import { c0712 } from './C0712.ts';
import { c0713 } from './C0713.ts';

const LABELS = ['added code session', 'remark', 'server', 'cache view', 'annotation step created', 'count', 'import', 'tooltip'];

/** Unit profile session search state profile canvas. */
export function c0723(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 46 ? 'template' : 'diff';
	return label + result + c0712(result.slice(1)) + c0713(label);
}
