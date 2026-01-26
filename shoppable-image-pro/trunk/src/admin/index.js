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
import { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import apiFetch from '@wordpress/api-fetch';
import './admin.scss';
import { Dot } from 'components/PopoverDot/Dot';
import { ColorPalette } from '@wordpress/block-editor';

const { createRoot } = wp.element;

function getThemeColors() {
	const themeColors = window.WpplugzAdminData?.themeColors ?? [];

	if ( themeColors.length ) {
		const validatedColors = themeColors.filter( ( color ) => {
			if ( color.color.startsWith( 'var' ) ) {
				const value = getComputedStyle( document.documentElement )
					.getPropertyValue( color.color )
					.trim();
				return Boolean( value );
			}
			return true;
		} );
		return validatedColors;
	}
	return themeColors;
}

const ShoppableImageAdminPage = () => {
	const themeColors = getThemeColors();

	const [ isSaving, setIsSaving ] = useState( false );
	const [ dot, setDotOption ] = useState( 'one' );
	const [ icon, setIconOption ] = useState( 'one' );
	const [ dotColor, setDotColor ] = useState( '#ffffff' );
	const [ iconColor, setIconColor ] = useState( '#00000024' );
	const [ isLoading, setIsLoading ] = useState( false );
	const [ showProductImage, setShowProductImage ] = useState( true );
	const [ showDotAnimation, setShowDotAnimation ] = useState( true );

	const getOptions = useCallback( () => {
		setIsLoading( true );

		apiFetch( { path: '/wp/v2/settings' } )
			.then( ( res ) => {
				setDotOption( res.wpplugz_shoppable_image_dot_global );
				setIconOption( res.wpplugz_shoppable_image_dot_icon_global );
				setDotColor( res.wpplugz_shoppable_image_dot_color_global );
				setIconColor(
					res.wpplugz_shoppable_image_dot_icon_color_global
				);
				setShowProductImage(
					res.wpplugz_shoppable_image_show_product_image_global
				);
				setIsLoading( false );
				setShowDotAnimation(
					res.wpplugz_shoppable_image_show_dot_animation_global
				);
			} )
			.catch( ( err ) => {
				console.error( 'Error fetching settings:', err );
				setIsLoading( false );
			} );
	}, [] );

	const handleSaveOptions = () => {
		setIsSaving( true );

		apiFetch( {
			path: '/wp/v2/settings',
			method: 'POST',
			data: {
				wpplugz_shoppable_image_dot_global: dot,
				wpplugz_shoppable_image_dot_icon_global: icon,
				wpplugz_shoppable_image_dot_color_global: dotColor,
				wpplugz_shoppable_image_dot_icon_color_global: iconColor,
				wpplugz_shoppable_image_show_product_image_global:
					Boolean( showProductImage ),
				wpplugz_shoppable_image_show_dot_animation_global:
					Boolean( showDotAnimation ),
			},
		} )
			.then( () => setIsSaving( false ) )
			.catch( ( err ) => {
				console.error( 'Error saving settings:', err );
				setIsSaving( false );
			} );
	};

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
								'Shoppable Image Pro - Plugin Settings',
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
											'Dot Options',
											'wpplugz-shoppable-image'
										) }
									</h2>
								</div>
							</div>
						</div>
						<div className="shoppable-image-plugin__settings">
							<div className="shoppable-image-plugin_controls">
								<div className="shoppable-image-plugin_control">
									<h2>
										{ __(
											'Dot Type',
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
											'Dot Color',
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
											'Icon Type',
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
											'Icon Color',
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
											'Preview of the Dot',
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
								<CheckboxControl
									label={ __(
										'Show Dot Animation',
										'wpplugz-shoppable-image-pro'
									) }
									checked={ showDotAnimation }
									onChange={ setShowDotAnimation }
								/>
							</div>
						</div>
						<div className="shoppable-image-plugin__settings">
							<div className="shoppable-image-plugin_controls">
								<div className="shoppable-image-plugin_control">
									<h2>
										{ __(
											'Tooltip Options',
											'wpplugz-shoppable-image'
										) }
									</h2>
								</div>
							</div>
						</div>
						<div className="shoppable-image-plugin__settings">
							<div className="shoppable-image-plugin_controls">
								<div className="shoppable-image-plugin_control">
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
										'Dot Options.',
										'wpplugz-shoppable-image'
									) }
								</h2>
								<CheckboxControl
									label={ __(
										'Show Dot Animation',
										'wpplugz-shoppable-image-pro'
									) }
									checked={ showDotAnimation }
									onChange={ setShowDotAnimation }
								/>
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
								<div
									className="shoppable-image-plugin__footer-link"
									style={ { marginBottom: '8px' } }
								>
									{ __(
										'Looking for support?',
										'wpplugz-shoppable-image'
									) }{ ' ' }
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

// Render the admin page
document.addEventListener( 'DOMContentLoaded', () => {
	const container = document.getElementById(
		'wpplugz-shoppable-image-pro-admin'
	);

	if ( container && createRoot ) {
		const root = createRoot( container );
		root.render( <ShoppableImageAdminPage /> );
	}
} );
