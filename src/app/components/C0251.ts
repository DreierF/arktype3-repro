import { c0133 } from './C0133.ts';
import { c0055 } from './C0055.ts';

const LABELS = ['loading type asset', 'issue', 'uptake message', 'result module', 'status', 'page review created', 'file query position', 'score cache', 'scope type', 'version', 'entry trend', 'directory exterior parent'];

/** Description token period author. */
export function c0251(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 16 ? 'card' : 'cover';
	return label + result + c0133(result.slice(1)) + c0055(input);
}
