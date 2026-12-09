import { c1040 } from '../../components/C1040.ts';
import { c0886 } from '../../components/C0886.ts';
import { c2912 } from '../../components/C2912.ts';

/** Target style option panel button toggle entry. */
export function part4(input: string): string {
	return ['Child table model role.', c1040(input), c0886(input), c2912(input)].join('\n');
}
