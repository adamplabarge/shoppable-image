/**
 * The admin page for the Shoppable Image plugin.
 * Allows the user to set the global options for the plugin.
 * It uses the WordPress API to save the options to the database.
 */
import React, { useCallback } from 'react';
import {
	RadioControl,
	Icon,
	Button,
	Spinner,
	CheckboxControl,
} from '@wordpress/components';
import { render, useState, useEffect } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import './admin.scss';
// TODO: Convert to @wordpress/api-fetch
import api from '@wordpress/api';
import { Dot } from 'components/PopoverDot/Dot';
import { ColorPalette } from '@wordpress/block-editor';

/**
 * Get the theme colors from the global data.
 * 
 * @returns {Array} An array of theme colors.
 */
function getThemeColors() {
	// Get the theme colors from the global data.
	const themeColors = window.WpplugzAdminData?.themeColors ?? [];

	if (themeColors.length) {
		const validatedColors = themeColors.filter( ( color ) => {
			if (color.color.startsWith( 'var' )) {
				const value = getComputedStyle(document.documentElement).getPropertyValue(color.color).trim();
				const hasValue = Boolean(value);
				return hasValue;
			} 
			return true;
		})
		return validatedColors;
	}
	return themeColors;
}

/**
 * The Shoppable Image admin page.
 */
const ShoppableImageAdminPage = () => {
	// Get the theme colors from the global data.
	const themeColors = getThemeColors();

	// State for the saving status.
	const [ isSaving, setIsSaving ] = useState( false );

	// State for the dot type.
	const [ dot, setDotOption ] = useState( 'one' );

	// State for the icon type.
	const [ icon, setIconOption ] = useState( 'one' );

	// State for the dot color.
	const [ dotColor, setDotColor ] = useState( '##fff' );

	// State for the icon color.
	const [ iconColor, setIconColor ] = useState( '#000' );

	// State for the loading status.
	const [ isLoading, setIsLoading ] = useState( false );

	const [ showProductImage, setShowProductImage ] = useState( true );

	//	Function to get the options from the database.
	const getOptions = useCallback( () => {
		setIsLoading( true );

		// TODO: Convert to @wordpress/api-fetch
		const settings = new api.models.Settings();

		settings
			.fetch()
			.then( ( res ) => {
				const selectedDot = res.wpplugz_shoppable_image_dot_global;
				const selectedIcon =
					res.wpplugz_shoppable_image_dot_icon_global;
				const selectedDotColor =
					res.wpplugz_shoppable_image_dot_color_global;
				const selectedIconColor =
					res.wpplugz_shoppable_image_dot_icon_color_global;
				const showProductImage =
					res.wpplugz_shoppable_image_show_product_image_global;

				setDotOption( selectedDot );
				setIconOption( selectedIcon );
				setDotColor( selectedDotColor );
				setIconColor( selectedIconColor );
				setShowProductImage( showProductImage );

				setIsLoading( false );
			} )
			.catch( ( err ) => {
				throw new Error( err );
			} );
	}, [
		setIsLoading,
		setDotOption,
		setIconOption,
		setDotColor,
		setIconColor,
		setShowProductImage,
	] );

	//	Function to save the options to the database.
	const handleSaveOptions = () => {
		setIsSaving( true );
		const settings = new api.models.Settings( {
			wpplugz_shoppable_image_dot_global: dot,
			wpplugz_shoppable_image_dot_icon_global: icon,
			wpplugz_shoppable_image_dot_color_global: dotColor,
			wpplugz_shoppable_image_dot_icon_color_global: iconColor,
			wpplugz_shoppable_image_show_product_image_global: showProductImage,
		} );
		settings.save().then( () => {
			setIsSaving( false );
		} );
	};

	//	Get the options when the component mounts.
	useEffect( () => {
		getOptions();
	}, [ getOptions ] );

	const dotStyle = {
		type: dot,
		color: dotColor,
		icon: icon,
		iconColor: iconColor,
	};

	return (
		<>
			<div className="shoppable-image-plugin__header">
				<div className="shoppable-image-plugin__container">
					<div className="shoppable-image-plugin__title">
						<h1>
							{ __(
								'Shoppable Image Plugin Settings',
								'wpplugz-shoppable-image'
							) }{ ' ' }
							<Icon icon="admin-plugins" />
						</h1>
					</div>
				</div>
			</div>
			{ isLoading ? (
				<Spinner />
			) : (
				<div className="shoppable-image-plugin__main">
					<div>
						<div className="shoppable-image-plugin__settings">
							<div className="shoppable-image-plugin_controls">
								<div className="shoppable-image-plugin_control">
									<h2>
										{ __(
											'Dot type',
											'wpplugz-shoppable-image'
										) }
									</h2>
									<RadioControl
										selected={ dot }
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
										onChange={ setDotOption }
									/>
								</div>
								<div className="shoppable-image-plugin_control">
									<h2>
										{ __(
											'Dot color',
											'wpplugz-shoppable-image'
										) }
									</h2>
									<ColorPalette
										colors={ themeColors }
										value={ dotColor }
										onChange={ setDotColor }
										disableCustomColors={ false }
										style={ { maxWidth: '200px' } }
										enableAlpha
									/>
								</div>
							</div>
							<div className="shoppable-image-plugin_controls">
								<div className="shoppable-image-plugin_control">
									<h2>
										{ __(
											'Icon type',
											'wpplugz-shoppable-image'
										) }
									</h2>
									<RadioControl
										selected={ icon }
										options={ [
											{
												label: 'Plus',
												value: 'icon-plus',
											},
											{
												label: 'Point',
												value: 'icon-point',
											},
											{ label: 'x', value: 'icon-x' },
											{
												label: 'Star',
												value: 'icon-star',
											},
											{
												label: 'Heart',
												value: 'icon-heart',
											},
										] }
										onChange={ setIconOption }
									/>
								</div>
								<div className="shoppable-image-plugin_control">
									<h2>
										{ __(
											'Icon color',
											'wpplugz-shoppable-image'
										) }
									</h2>
									<ColorPalette
										colors={ themeColors }
										value={ iconColor }
										onChange={ setIconColor }
										disableCustomColors={ false }
										style={ { maxWidth: '200px' } }
										enableAlpha
									/>
								</div>
							</div>
							<div className="shoppable-image-plugin_controls">
								<div className="shoppable-image-plugin_control">
									<h2>
										{ __(
											'Preview of the dot',
											'wpplugz-shoppable-image'
										) }
									</h2>
									<div className="shpimg">
										<div className="shpimg__wrapper">
											<div className="shpimg__dots-list">
												<ul>
													<li className="shpimg__dot-wrap">
														<Dot
															dotStyle={
																dotStyle
															}
														/>
													</li>
												</ul>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className="shoppable-image-plugin__settings">
							<div className="shoppable-image-plugin_control">
								<h2>
									{ __(
										'Tooltip Options.',
										'wpplugz-shoppable-image'
									) }
								</h2>
								<CheckboxControl
									label={ __(
										'Show Product Image',
										'wpplugz-shoppable-image-pro'
									) }
									checked={ showProductImage }
									onChange={ setShowProductImage }
								/>
							</div>
						</div>
						<div className="shoppable-image-plugin__footer">
							<Button
								variant="primary"
								onClick={ handleSaveOptions }
								disabled={ isSaving }
							>
								{ __( 'Save', 'wpplugz-shoppable-image' ) }
							</Button>
							<div className="shoppable-image-plugin__footer-links">
								<div className="shoppable-image-plugin__footer-link">
									{ __(
										'Looking for more features, like customize dots, custom descriptions and more?',
										'wpplugz-shoppable-image'
									) }{ ' ' }
									&nbsp;
									<a
										href="https://www.shoppableimageswc.com/"
										target="_blank"
										rel="noopener noreferrer"
										className="shoppable-image-plugin__support-link"
									>
										{ __(
											'Check out Shoppable Images Pro.',
											'wpplugz-shoppable-image'
										) }
									</a>
								</div>
								<div
									className="shoppable-image-plugin__footer-link"
									style={ { marginBottom: '8px' } }
								>
									{ __(
										'Looking for support?',
										'wpplugz-shoppable-image'
									) }{ ' ' }
									&nbsp;
									<a
										href="https://wordpress.org/support/plugin/wpplugz-shoppable-image/"
										target="_blank"
										rel="noopener noreferrer"
										className="shoppable-image-plugin__support-link"
									>
										{ __(
											'Contact us on the support forum.',
											'wpplugz-shoppable-image'
										) }
									</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			) }
		</>
	);
};

//	Render the admin page.
document.addEventListener( 'DOMContentLoaded', () => {
	const htmlOutput = document.getElementById(
		'wpplugz-shoppable-image-admin'
	);

	if ( htmlOutput ) {
		render( <ShoppableImageAdminPage />, htmlOutput );
	}
} );
