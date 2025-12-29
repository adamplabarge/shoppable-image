import { useSelect } from '@wordpress/data';

interface ThemeColor {
	name: string;
	slug: string;
	color: string;
}

interface BlockEditorStore {
	getSettings: () => { colors?: ThemeColor[] };
}

export function useThemeColors(): ThemeColor[] | undefined {
	return useSelect(
		( select: ( store: string ) => BlockEditorStore | undefined ) => {
			const blockEditorStore = select( 'core/block-editor' );

			if ( ! blockEditorStore ) {
				return undefined;
			}

			const settings = blockEditorStore.getSettings();

			return settings.colors;
		},
		[]
	);
}
