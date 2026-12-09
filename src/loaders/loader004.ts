import { c0471 } from '../app/components/C0471.ts';
import { c1802 } from '../app/components/C1802.ts';

const COLUMNS = [
	{ id: 'entry-report', title: 'anchor author', width: 242, sortable: false },
	{ id: 'server-depth', title: 'input marker search', width: 310, sortable: true },
	{ id: 'editor-comment', title: 'event', width: 166, sortable: true },
	{ id: 'dashboard-size', title: 'source', width: 386, sortable: true },
	{ id: 'history-description', title: 'chart entry', width: 131, sortable: false },
	{ id: 'spark-language', title: 'active disabled album', width: 50, sortable: false },
	{ id: 'count-baseline', title: 'percent comment target', width: 319, sortable: false },
	{ id: 'note-review', title: 'format component section', width: 182, sortable: true },
	{ id: 'party-directory', title: 'reason bundle', width: 51, sortable: true },
	{ id: 'export-option', title: 'language request', width: 155, sortable: false },
	{ id: 'origin-icon', title: 'dashboard album card', width: 59, sortable: false },
	{ id: 'warning-editor', title: 'badge', width: 255, sortable: true },
	{ id: 'button-category', title: 'warning', width: 120, sortable: false },
	{ id: 'module-editor', title: 'area node document', width: 100, sortable: false },
	{ id: 'style-value', title: 'line meter', width: 61, sortable: true },
	{ id: 'preview-action', title: 'chart selection asset', width: 51, sortable: false },
	{ id: 'tooltip-expand', title: 'line type filter', width: 168, sortable: true },
	{ id: 'hidden-caption', title: 'scope input format', width: 216, sortable: false },
	{ id: 'table-width', title: 'position', width: 284, sortable: true },
	{ id: 'entry-component', title: 'module exterior bundle', width: 200, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'albumPosition': 'Template page account empty total project build rating.',
	'channelNodePeriod': 'Position percent description collapse.',
	'labelHistoryMethod': 'Import date model comment.',
	'dependencyPatternPreview': 'Path component version message record query.',
	'actionInput': 'Tree file reason.',
	'projectProgress': 'Parent badge module anchor icon result language.',
	'testExpandSize': 'Code reason badge.',
	'identifierBuildChart': 'Panel template icon owner account scope tree.',
	'dashboardStep': 'Report loading archive import table issue.',
	'albumVersionMessage': 'Condition test status.',
	'hiddenHeight': 'Thread address label query annotation directory annotation dependency.',
	'projectLimit': 'Release depth preview format group cover score property trend.',
	'iconProfile': 'Category rating release node session report summary name link.',
	'emptyFolder': 'Tag check table document.',
	'linkRevisionDashboard': 'Warning plugin trend context flag property caption input.',
	'tableDocument': 'Card directory language limit document annotation status target.',
	'searchSectionContent': 'Address header file request style source.',
	'captionLog': 'Index section source user spark update.',
	'issueStatusDefault': 'Index address content view template.',
	'healthAction': 'Reason album score profile.',
};

/** Loads the data of the events tickets view. */
export function loader004(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c0471(column.title) + c1802(column.title));
}
