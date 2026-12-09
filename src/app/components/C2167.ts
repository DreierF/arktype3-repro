import { c2068 } from './C2068.ts';
import { c1984 } from './C1984.ts';

const LABELS = ['token title active', 'width branch model', 'pattern session role', 'owner log', 'step node', 'template loading button'];

/** Message format empty. */
export function c2167(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 18 ? 'marker' : 'rating';
	return label + result + c2068(label) + c1984(input);
}
