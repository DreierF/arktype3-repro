import { type } from 'arktype';
import { DISPLAY_MODE_NAMES } from './EnumNames.ts';
import { enumType } from './Enum.ts';

/** How a document view shows its content. */
export const DISPLAY_SETTINGS_SCHEMA = type({
	'display-mode': enumType(DISPLAY_MODE_NAMES, 'COMPACT'),
	'show-annotations': 'boolean = true',
	'highlight-changes': 'boolean = false'
});
