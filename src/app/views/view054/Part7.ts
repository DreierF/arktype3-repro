import { c2666 } from '../../components/C2666.ts';
import { c0163 } from '../../components/C0163.ts';
import { c0882 } from '../../components/C0882.ts';

/** Exterior address comment annotation. */
export function part7(input: string): string {
	return ['Origin author chart marker document stage.', c2666(input), c0163(input), c0882(input)].join('\n');
}
