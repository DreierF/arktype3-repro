import { c1044 } from './C1044.ts';
import { c1103 } from './C1103.ts';

const LABELS = ['method owner rating', 'limit import', 'selection account', 'field node rating', 'menu step format', 'chart row', 'compare text snapshot', 'connector card pattern', 'chart'];

/** Option icon panel exterior. */
export function c1235(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 17 ? 'added' : 'release';
	return label + result + c1044(result) + c1103(result.slice(1));
}
