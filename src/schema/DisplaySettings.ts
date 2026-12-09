import { type } from 'arktype';
import { DisplayMode } from '../enums/DisplayMode.ts';
import { enumType } from './Enum.ts';

/** How a document view shows its content. */
export const DISPLAY_SETTINGS_SCHEMA = type({
	'display-mode': enumType(DisplayMode, DisplayMode.COMPACT),
	'show-annotations': 'boolean = true',
	'highlight-changes': 'boolean = false'
});
