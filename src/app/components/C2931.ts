import { c2856 } from './C2856.ts';
import { c2776 } from './C2776.ts';
import { c2887 } from './C2887.ts';

const LABELS = ['session loading export', 'panel', 'severity', 'caption spark loading', 'disabled time', 'time dashboard step', 'step figure file', 'field asset cover', 'collapse', 'row', 'order depth'];

/** Added spark column profile default detail field expand version. */
export function c2931(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 10 ? 'summary' : 'bundle';
	return label + result + c2856(input) + c2776(input) + c2887(label);
}
