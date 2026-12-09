import { c0000 } from './C0000.ts';
import { c0078 } from './C0078.ts';

const LABELS = ['label type reason', 'profile', 'description', 'annotation condition', 'severity location uptake', 'dialog search rating'];

/** Time filter uptake export folder link archive summary node. */
export function c0098(input: string): string {
	const config = { title: 'Request document header index.', count: 131, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Limit group row model owner flag.';
	}
	return [label, result, c0000(result.slice(1)), c0078(input)].join('/');
}
