import { c2822 } from '../app/components/C2822.ts';
import { c1705 } from '../app/components/C1705.ts';

const COLUMNS = [
	{ id: 'progress-pattern', title: 'mode', width: 313, sortable: false },
	{ id: 'order-album', title: 'width version', width: 54, sortable: true },
	{ id: 'node-pattern', title: 'test', width: 240, sortable: false },
	{ id: 'view-token', title: 'count', width: 111, sortable: false },
	{ id: 'project-token', title: 'index', width: 106, sortable: true },
	{ id: 'toggle-disabled', title: 'version issue field', width: 155, sortable: false },
	{ id: 'diff-revision', title: 'unit element status', width: 303, sortable: true },
	{ id: 'unit-party', title: 'list warning plugin', width: 123, sortable: true },
	{ id: 'address-mode', title: 'path detail loading', width: 269, sortable: false },
	{ id: 'added-label', title: 'method', width: 167, sortable: false },
	{ id: 'source-key', title: 'area line', width: 206, sortable: false },
	{ id: 'selection-import', title: 'preview history', width: 159, sortable: false },
	{ id: 'dependency-tooltip', title: 'parent review import', width: 251, sortable: false },
	{ id: 'task-history', title: 'condition editor', width: 162, sortable: true },
	{ id: 'group-card', title: 'setting', width: 83, sortable: true },
	{ id: 'rule-condition', title: 'trend', width: 334, sortable: false },
	{ id: 'connector-file', title: 'style', width: 126, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'addedConnector': 'Project section version search clock level.',
	'snapshotAreaTable': 'Source history session comment toggle code dashboard revision build.',
	'menuIcon': 'Title figure panel canvas user category owner.',
	'levelThread': 'Test dashboard width template module message style revision.',
	'layoutItemIcon': 'Child option order model icon tag update event.',
	'disabledDurationDepth': 'Project template exterior option.',
	'tooltipLocationImport': 'Order view limit level annotation document.',
	'clockStatus': 'Template flag property loading disabled owner.',
	'compareHeaderThread': 'Period task active.',
	'pathBuild': 'Condition owner name entry order target.',
	'typeLoadingToggle': 'Record sort folder mode pattern address element.',
	'keyPath': 'Disabled role disabled release node width table.',
	'ownerTask': 'Directory flag bundle group total spark item option.',
	'clockRecordVersion': 'Meter method location annotation history size detail file.',
	'sessionAuthorComment': 'Category column data.',
	'flagWidgetStatus': 'Model card diff diff dialog branch format user asset.',
	'templateStepDiff': 'Content comment position tooltip.',
};

/** Loads the data of the heatmap layouts view. */
export function loader121(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c2822(column.title) + c1705(column.title));
}
