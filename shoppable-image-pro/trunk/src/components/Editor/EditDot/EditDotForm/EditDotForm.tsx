import { __ } from '@wordpress/i18n';
import {
	RadioControl,
	TextControl,
	CheckboxControl,
	TabPanel,
} from '@wordpress/components';
import { ColorPalette } from '@wordpress/block-editor';
import { Dot } from 'common/types';
import { useThemeColors } from 'common/useThemeColors';
import { useShoppableSettings } from 'common/useShoppableSettings';

export type EditDotProps = {
	dot: Dot;
	onDotChange: ( dot: Dot ) => void;
};

export const EditDotForm = ( { dot, onDotChange }: EditDotProps ) => {
	const { settings } = useShoppableSettings();

	console.log( 'EditDotForm settings:', settings );

	const themeColors = useThemeColors();

	const updateDotColor = ( color: Dot[ 'dot_color' ] ) => {
		onDotChange( { ...dot, dot_color: color } );
	};

	const updateIconColor = ( color: Dot[ 'icon_color' ] ) => {
		onDotChange( { ...dot, icon_color: color } );
	};

	const updateDotType = ( type: Dot[ 'dot_type' ] ) => {
		onDotChange( { ...dot, dot_type: type } );
	};

	const updateIconType = ( type: Dot[ 'icon_type' ] ) => {
		onDotChange( { ...dot, icon_type: type } );
	};

	const updateDotDescription = ( description: Dot[ 'description' ] = '' ) => {
		onDotChange( { ...dot, description } );
	};

	const toggleShowDescription = ( showDescription: Dot[ 'show_description' ] ) => {
		onDotChange( { ...dot, show_description: showDescription } );
	};

	const togglePreHovered = ( preHovered: Dot[ 'pre_hovered' ] ) => {
		onDotChange( { ...dot, pre_hovered: preHovered } );
	};

	const toggleShowProductImage = ( showProductImage: Dot[ 'show_product_image' ] ) => {
		onDotChange( { ...dot, show_product_image: showProductImage } );
	};

	const toggleShowDotAnimation = ( showDotAnimation: Dot[ 'show_dot_animation' ] ) => {
		onDotChange( { ...dot, show_dot_animation: showDotAnimation } );
	};

	return (
		<TabPanel
			className="edit-dot-tabs"
			activeClass="active-tab"
			initialTabName="appearance"
			tabs={ [
				{
					name: 'appearance',
					title: __( 'Appearance', 'wpplugz-shoppable-image-pro' ),
					className: 'appearance-tab',
				},
				{
					name: 'settings',
					title: __( 'Settings', 'wpplugz-shoppable-image-pro' ),
					className: 'settings-tab',
				},
			] }
		>
			{ ( tab ) => {
				if ( tab.name === 'appearance' ) {
					return (
						<div
							className="form-container"
							style={ {
								display: 'flex',
								gap: '24px',
								flexWrap: 'wrap',
								alignItems: 'stretch',
							} }
						>
							<div style={ { flex: 1 } }>
								<div
									className="form-section"
									style={ {
										padding: '16px',
										border: '1px solid #ccc',
										borderRadius: '4px',
										minHeight: '100%',
										display: 'flex',
										flexDirection: 'column',
										justifyContent: 'space-between',
									} }
								>
									<div>
										<h2>
											{ __(
												'Dot Shape',
												'wpplugz-shoppable-image-pro'
											) }
										</h2>
										<RadioControl
											selected={
												dot.dot_type ||
												settings?.dot ||
												'circle'
											}
											options={ [
												{
													label: 'Circle',
													value: 'circle',
												},
												{
													label: 'Square',
													value: 'square',
												},
												{
													label: 'Diamond',
													value: 'diamond',
												},
											] }
											onChange={ updateDotType }
										/>
									</div>
									<div>
										<h2>
											{ __(
												'Dot Color',
												'wpplugz-shoppable-image-pro'
											) }
										</h2>
										<ColorPalette
											colors={ themeColors }
											value={
												( dot.dot_color as string ) ||
												settings?.dotColor as string ||
												'#ff6b00'
											}
											onChange={ updateDotColor }
											disableCustomColors={ false }
											style={ { maxWidth: '200px' } }
											enableAlpha
										/>
									</div>
								</div>
							</div>
							<div style={ { flex: 1 } }>
								<div
									className="form-section"
									style={ {
										padding: '16px',
										border: '1px solid #ccc',
										borderRadius: '4px',
										minHeight: '100%',
										display: 'flex',
										flexDirection: 'column',
										justifyContent: 'space-between',
									} }
								>
									<div>
										<h2>
											{ __(
												'Icon',
												'wpplugz-shoppable-image-pro'
											) }
										</h2>
										<RadioControl
											selected={
												dot.icon_type ||
												settings?.icon ||
												'icon-plus'
											}
											options={ [
												{
													label: 'Plus',
													value: 'icon-plus',
												},
												{
													label: 'Point',
													value: 'icon-point',
												},
												{ label: 'X', value: 'icon-x' },
												{
													label: 'Star',
													value: 'icon-star',
												},
												{
													label: 'Heart',
													value: 'icon-heart',
												},
											] }
											onChange={ updateIconType }
										/>
									</div>
									<div>
										<h2>
											{ __(
												'Icon Color',
												'wpplugz-shoppable-image-pro'
											) }
										</h2>
										<ColorPalette
											colors={ themeColors }
											value={
												( dot.icon_color as string ) ||
												settings?.iconColor as string ||
												'#ffffff'
											}
											onChange={ updateIconColor }
											disableCustomColors={ false }
											style={ { maxWidth: '200px' } }
											enableAlpha
										/>
									</div>
								</div>
							</div>
							<div
								className="form-container"
								style={ { marginTop: '4px', flex: 1 } }
							>
								<div
									className="form-section"
									style={ {
										padding: '16px',
										border: '1px solid #ccc',
										borderRadius: '4px',
										flex: 1
									} }
								>
									<h2 style={ { marginBottom: '2rem' } }>
										{ __(
											'Dot Animation',
											'wpplugz-shoppable-image-pro'
										) }
									</h2>
									<CheckboxControl
										label={ __(
											'Show Dot Animation',
											'wpplugz-shoppable-image-pro'
										) }
										checked={ dot.show_dot_animation !== undefined ? dot.show_dot_animation : settings?.showDotAnimation }
										onChange={ toggleShowDotAnimation }
									/>
								</div>
							</div>
						</div>
					);
				}

				if ( tab.name === 'settings' ) {
					return (
						<>
							<div className="form-container">
								<div style={ { flex: 1 } }>
									<div
										className="form-section"
										style={ {
											padding: '16px',
											border: '1px solid #ccc',
											borderRadius: '4px',
										} }
									>
										<h2 style={ { marginBottom: '2rem' } }>
											{ __(
												'Short Description',
												'wpplugz-shoppable-image-pro'
											) }
										</h2>
										<CheckboxControl
											label={ __(
												'Enable Short Description',
												'wpplugz-shoppable-image-pro'
											) }
											checked={
												dot.show_description || false
											}
											onChange={ toggleShowDescription }
										/>
										<div style={ { height: '16px' } }></div>
										<p>
											{ __(
												'Edit Short Description',
												'wpplugz-shoppable-image-pro'
											) }
										</p>
										<TextControl
											value={ dot.description || '' }
											onChange={ updateDotDescription }
										/>
									</div>
								</div>
							</div>

							<div
								className="form-container"
								style={ { marginTop: '24px' } }
							>
								<div
									className="form-section"
									style={ {
										padding: '16px',
										border: '1px solid #ccc',
										borderRadius: '4px',
									} }
								>
									<h2 style={ { marginBottom: '2rem' } }>
										{ __(
											'Product Card',
											'wpplugz-shoppable-image-pro'
										) }
									</h2>
									<CheckboxControl
										label={ __(
											'Opened on load',
											'wpplugz-shoppable-image-pro'
										) }
										checked={ dot.pre_hovered || false }
										onChange={ togglePreHovered }
									/>
									<CheckboxControl
										label={ __(
											'Show Product Image',
											'wpplugz-shoppable-image-pro'
										) }
										checked={
											dot.show_product_image !== undefined ? dot.show_product_image : settings?.showProductImage
										}
										onChange={ toggleShowProductImage }
									/>
								</div>
							</div>
						</>
					);
				}

				return null;
			} }
		</TabPanel>
	);
};
