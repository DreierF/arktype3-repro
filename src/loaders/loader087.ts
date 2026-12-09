import { c1125 } from '../app/components/C1125.ts';
import { c2832 } from '../app/components/C2832.ts';

const COLUMNS = [
	{ id: 'editor-entry', title: 'revision role', width: 172, sortable: false },
	{ id: 'version-reason', title: 'field task', width: 368, sortable: true },
	{ id: 'health-title', title: 'exterior row', width: 360, sortable: false },
	{ id: 'dashboard-clock', title: 'change', width: 54, sortable: true },
	{ id: 'field-trend', title: 'alert export config', width: 299, sortable: false },
	{ id: 'version-test', title: 'node button context', width: 350, sortable: true },
	{ id: 'marker-method', title: 'icon', width: 96, sortable: true },
	{ id: 'rule-collapse', title: 'config link', width: 229, sortable: true },
	{ id: 'content-party', title: 'menu channel menu', width: 190, sortable: false },
	{ id: 'height-range', title: 'order', width: 342, sortable: false },
	{ id: 'range-branch', title: 'count hidden', width: 243, sortable: true },
	{ id: 'owner-title', title: 'created', width: 240, sortable: false },
	{ id: 'icon-toggle', title: 'method', width: 169, sortable: true },
	{ id: 'toggle-link', title: 'identifier', width: 293, sortable: true },
	{ id: 'table-bundle', title: 'menu version task', width: 397, sortable: true },
	{ id: 'album-config', title: 'depth', width: 180, sortable: false },
	{ id: 'score-message', title: 'summary', width: 265, sortable: true },
	{ id: 'data-limit', title: 'dashboard index', width: 122, sortable: false },
	{ id: 'module-annotation', title: 'state child', width: 95, sortable: false },
	{ id: 'import-height', title: 'text', width: 157, sortable: false },
	{ id: 'panel-row', title: 'uptake order child', width: 85, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'collapseChangePlugin': 'Position change view sort depth remark width album alert.',
	'statusPath': 'Toggle role history expand cover list.',
	'treeSettingAsset': 'View import dashboard.',
	'summaryTrendActive': 'History size setting path result channel.',
	'optionProperty': 'Status health archive flag.',
	'conditionStyleAnnotation': 'Meter section canvas.',
	'methodPositionKey': 'Reason config profile trend level link unit.',
	'alertArea': 'Address review import template report.',
	'childLink': 'Tree step disabled option event method rule.',
	'columnReleaseSort': 'Meter target context stage.',
	'addedLog': 'Baseline component clock filter area element.',
	'periodTask': 'Info spark file code index error view.',
	'roleQuery': 'Category dependency disabled.',
	'fileStageDashboard': 'Anchor model panel reason warning task user.',
	'warningMeterLink': 'Message scope height table count progress.',
	'modelRange': 'Table icon comment.',
	'rangeUnitSeverity': 'Link panel export.',
	'textMessageTest': 'Filter badge plugin role severity panel element profile score.',
	'rangeTime': 'Collapse element style session location status.',
	'uptakeElementStatus': 'Annotation owner row text value sort asset disabled.',
	'exportToggleUptake': 'Page anchor severity card folder role warning selection.',
};

/** Loads the data of the workspace agents view. */
export function loader087(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1125(column.title) + c2832(column.title));
}
