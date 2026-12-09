import { c2144 } from './C2144.ts';
import { c2035 } from './C2035.ts';

const LABELS = ['duration identifier issue', 'index', 'icon', 'label layout', 'marker export description'];

/** Category position rating status list text default header. */
export function c2187(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 23 ? 'anchor' : 'list';
	return label + result + c2144(label) + c2035(label);
}
