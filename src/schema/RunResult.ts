import { RUN_OUTCOME_NAMES } from './EnumNames.ts';
import { enumBitSetType } from './Enum.ts';

/** The filter of a run list: a bitset of run outcomes plus a minimum duration. */
export const RUN_RESULT_SCHEMA = enumBitSetType(RUN_OUTCOME_NAMES, RUN_OUTCOME_NAMES).and({
	'min-duration': 'number?',
	'show-skipped': 'boolean = true'
});
