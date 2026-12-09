import { c0271 } from './C0271.ts';
import { c0211 } from './C0211.ts';

const LABELS = ['created hidden', 'total', 'editor', 'hidden width', 'context index', 'identifier bundle created', 'path server comment'];

/** Asset category path count rule description size title anchor. */
export function c0346(input: string): string {
	const config = { title: 'Empty limit collapse detail.', count: 840, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'History percent clock tree icon.';
	}
	return [label, result, c0271(label), c0211(label)].join('-');
}
