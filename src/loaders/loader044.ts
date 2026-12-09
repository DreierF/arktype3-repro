import { c0535 } from '../app/components/C0535.ts';
import { c2584 } from '../app/components/C2584.ts';

const COLUMNS = [
	{ id: 'build-result', title: 'card', width: 101, sortable: true },
	{ id: 'percent-party', title: 'flag', width: 395, sortable: false },
	{ id: 'dependency-cover', title: 'type width', width: 132, sortable: true },
	{ id: 'row-editor', title: 'format preview', width: 225, sortable: false },
	{ id: 'step-anchor', title: 'anchor index log', width: 107, sortable: true },
	{ id: 'scope-property', title: 'menu sort button', width: 294, sortable: false },
	{ id: 'section-description', title: 'order session thread', width: 341, sortable: true },
	{ id: 'added-query', title: 'default percent trend', width: 400, sortable: true },
	{ id: 'marker-note', title: 'column dialog active', width: 52, sortable: false },
	{ id: 'disabled-asset', title: 'search setting health', width: 142, sortable: true },
	{ id: 'directory-thread', title: 'menu', width: 71, sortable: true },
	{ id: 'file-section', title: 'dependency dashboard', width: 288, sortable: false },
	{ id: 'module-account', title: 'entry file', width: 56, sortable: false },
	{ id: 'condition-default', title: 'dependency module bundle', width: 61, sortable: true },
	{ id: 'error-element', title: 'cache data', width: 292, sortable: false },
	{ id: 'index-range', title: 'update data account', width: 65, sortable: true },
	{ id: 'asset-cover', title: 'depth method comment', width: 314, sortable: true },
	{ id: 'health-figure', title: 'author value', width: 346, sortable: false },
	{ id: 'size-collapse', title: 'label', width: 177, sortable: true },
	{ id: 'diff-width', title: 'module', width: 192, sortable: false },
	{ id: 'author-default', title: 'action search icon', width: 177, sortable: false },
	{ id: 'format-filter', title: 'limit', width: 258, sortable: true },
	{ id: 'data-cache', title: 'group width component', width: 141, sortable: false },
	{ id: 'revision-log', title: 'default compare button', width: 316, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'progressCache': 'Cover file context export change history caption diff tag.',
	'sessionComment': 'Channel meter user page limit.',
	'authorStyleDiff': 'Token level event owner test.',
	'alertLineRequest': 'Layout module limit cover session meter list album.',
	'searchErrorFigure': 'Model stage depth dependency result anchor line task.',
	'widthMarker': 'List collapse period dashboard area remark step name.',
	'activeUptakeDefault': 'Card author path preview.',
	'connectorEntryIcon': 'Toggle diff health task plugin height.',
	'albumSpark': 'Log cache marker.',
	'reviewFigureEmpty': 'Spark section anchor order view.',
	'viewMenu': 'Error alert state content config archive identifier tree size.',
	'documentColumnAdded': 'Style record flag badge menu target mode target.',
	'assetPreviewAlbum': 'Target type comment group list dialog pattern line.',
	'codeTable': 'Info target group category condition link info.',
	'stateSourceComment': 'Module order dependency.',
	'alertConditionCondition': 'Button loading album state report exterior line anchor branch.',
	'rowMethod': 'Source size node.',
	'meterOwner': 'Rating build button button text chart compare.',
	'archiveBaseline': 'Parent level code config connector anchor.',
	'childLine': 'Task directory progress.',
	'connectorPercentMenu': 'Setting config change area.',
	'releaseAddressComment': 'Field canvas config row baseline type editor.',
	'depthConditionTest': 'Spark area role page scope baseline icon model marker.',
	'checkDisabled': 'Editor hidden name import diff added exterior.',
};

/** Loads the data of the diff measures view. */
export function loader044(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c0535(column.title) + c2584(column.title));
}
