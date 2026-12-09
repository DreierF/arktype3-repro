import { c0801 } from '../../components/C0801.ts';
import { c2647 } from '../../components/C2647.ts';

/** List view name module issue server scope path time. */
export function part8(input: string): string {
	return ['Plugin index document report.', c0801(input), c2647(input)].join('\n');
}
