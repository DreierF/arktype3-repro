import { c1383 } from './C1383.ts';
import { c1395 } from './C1395.ts';

const LABELS = ['comment', 'build change result', 'connector collapse percent', 'view', 'expand', 'progress tag health', 'config review duration', 'style', 'size unit', 'step figure'];

/** Button percent tree chart trend. */
export function c1546(input: string): string {
	const config = { title: 'Format widget error reason style editor.', count: 461, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Origin child duration row added.';
	}
	return [label, result, c1383(label), c1395(result)].join('/');
}
