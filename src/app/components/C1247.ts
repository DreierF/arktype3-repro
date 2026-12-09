import { c1208 } from './C1208.ts';

const LABELS = ['cache', 'author key', 'range connector dialog', 'import', 'exterior config record', 'chart asset', 'history position chart'];

/** Context clock revision cache mode category. */
export function c1247(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 17 ? 'session' : 'collapse';
	return label + result + c1208(label);
}
