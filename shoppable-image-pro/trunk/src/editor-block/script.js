/**
 * This controls the Shoppable Image front-end behaviors.
 * This also handles odd behaviors for the html select tag inside a tooltip.
 *
 * @since 1.0.0
 */
window.WPPlugzShoppableImage = ( function () {
	/**
	 * A utility class with helper functions.
	 *
	 * @since 1.0.0
	 */
	const utils = {
		/**
		 * Gets the HTMLCollection of .shpimg elements and converts to array.
		 *
		 * @since 1.0.0
		 * @return {HTMLDivElement[]}	An array of .shpimg elements.
		 */
		getContexts() {
			return Array.from( document.querySelectorAll( '.shpimg' ) );
		},
		/**
		 * A util to get some child elements of the .shpimg context divs.
		 *
		 * @since 1.0.0
		 * @param {HTMLDivElement[]} contexts  An array of .shpimg elements.
		 * @param {string}           className The class name to search for.
		 * @return {HTMLDivElement[]} Array	An array of elements with the className.
		 */
		getContextsElementsByClassName( contexts, className ) {
			return contexts.reduce( ( acc, curr ) => {
				return [
					...acc,
					...Array.from( curr.getElementsByClassName( className ) ),
				];
			}, [] );
		},
		/**
		 * Standard debounce function to rate limit event handlers.
		 *
		 * @since 1.0.0
		 * @param {Function} fn The function to debounce.
		 * @param {number}   ms The number of milliseconds to wait.
		 * @return {Function} The debounced function.
		 */
		debounce( fn, ms ) {
			let timeout;
			return function () {
				clearTimeout( timeout );
				timeout = setTimeout( () => fn.apply( this, arguments ), ms );
			};
		},
		/**
		 * A way to find out if the device is touch enabled.
		 *
		 * @since 1.0.0
		 * @return {boolean} True if touch is enabled, false if not.
		 */
		isTouchEnabled() {
			return (
				'ontouchstart' in window ||
				window.navigator.maxTouchPoints > 0 ||
				window.navigator.msMaxTouchPoints > 0
			);
		},
	};

	/**
	 * All device common functionality.
	 *
	 * @since 1.0.0
	 */
	const common = {
		/**
		 * The HTMLDivElement[] for the .shpimg elements. Thus the oppertatig contexts.
		 *
		 * @since 1.0.0
		 */
		contexts: [],
		dots: null,
		updateTooltipWidth() {
			this.contexts.forEach( ( context ) => {
				const imgWidth = context.offsetWidth;

				// Calc half imgWidth width to use for min tooltipWidth in clamp
				const halfWidth = imgWidth / 2;

				// Get each tooltip inside the shpimg
				const shpimgTooltips =
					context.querySelectorAll( '.shpimg__tooltip' );

				shpimgTooltips.forEach( function ( tooltip ) {
					// Get xPos and yPos from tooltip data attribute data-xPos
					const xPos = parseInt(
						tooltip.getAttribute( 'data-xpos' ),
						10
					);
					const yPos = parseInt(
						tooltip.getAttribute( 'data-ypos' ),
						10
					);

					// Calc preferred tooltipWidth
					let tooltipWidth = imgWidth - imgWidth * ( xPos / 100 );

					// Override tooltipWidth if xPos > 50 - single equation won't work for all xPos values
					if ( xPos > 50 ) {
						tooltipWidth = imgWidth * ( xPos / 100 );
					}
					tooltipWidth = 0.8 * imgWidth;

					// Set width to clamp for min, preferred, and max tooltipWidth
					// tooltip.style.width =
					// 	'clamp(calc(' +
					// 	halfWidth +
					// 	'px - 1.5rem), calc(' +
					// 	tooltipWidth +
					// 	'px - 1.5rem), 350px)';

					// Set transform translate based on dot position
					let translateX = '-' + xPos + '%';

					if ( xPos < 10 ) {
						translateX = '0%';
					} else if ( xPos > 90 ) {
						translateX = '-100%';
					}

					let translateY = '2rem';

					if ( yPos > 50 ) {
						translateY = 'calc(-100% - 1rem)';
					}

					tooltip.style.transform =
						'translate(' + translateX + ', ' + translateY + ')';
				} );
			} );
		},
		handleWooCommerceResetVariations() {
			// WooCommerce sets an inline visibility:visible to a.reset_variations - the 'clear' link -  once an attribute is selected for a variable product. If the user closes the tooltip a.reset_variations retains visibility:visible. Though not actually visible on screen, this visibility triggers the hover for the tooltip when the mouse hovers where the 'clear' link would appear in the tooltip, opening the tooltip when the mouse is not over the dot. This watches for any a.reset_variations that changes to visibility:visible and changes it to visibility:inherit.
			const resetVariations =
				document.querySelectorAll( 'a.reset_variations' );
			resetVariations.forEach( ( resetVariation ) => {
				const observer = new MutationObserver( ( mutations ) => {
					mutations.forEach( ( mutation ) => {
						if ( mutation.attributeName === 'style' ) {
							const visibility = resetVariation.style.visibility;

							if ( visibility === 'visible' ) {
								resetVariation.style.visibility = 'inherit';
							}
						}
					} );
				} );
				observer.observe( resetVariation, { attributes: true } );
			} );
		},
		addEventListeners() {
			window.addEventListener( 'resize', this.updateTooltipWidth );
		},
		preventDotClick() {
			this.getDots();

			this.dots.forEach( function ( element ) {
				element.addEventListener(
					'click',
					function ( e ) {
						e.preventDefault();
					},
					false
				);
			} );
		},
		getDots() {
			this.dots = utils.getContextsElementsByClassName(
				this.contexts,
				'shpimg__dot'
			);
		},
		init( contexts ) {
			this.contexts = contexts;
			utils.debounce( this.updateTooltipWidth(), 250 );
			this.addEventListeners();
			this.handleWooCommerceResetVariations();
			this.preventDotClick();
		},
	};

	/**
	 * All touch device functionality.
	 */
	const touchDevice = {
		dots: null,
		/**
		 * The HTMLDivElement[] for the .shpimg elements. Thus the oppertatig contexts.
		 *
		 * @since 1.0.0
		 */
		contexts: [],

		activeClickToggleBehavior() {
			function handleRemoveActiveClass( context ) {
				context
					.parent( '.shpimg__dot-wrap' )
					.classList.remove( 'shpimg__dot-wrap--active' );
			}
			function handleAddActiveClass( context ) {
				document
					.querySelectorAll( '.shpimg__dot-wrap' )
					.forEach( function ( wrap ) {
						wrap.classList.remove( 'shpimg__dot-wrap--active' );
					} );
				context
					.parent( '.shpimg__dot-wrap' )
					.addClass( 'shpimg__dot-wrap--active' );

				const tooltip = context.parent().find( '.shpimg__tooltip' );
				tooltip[ 0 ].scrollIntoView( {
					behavior: 'smooth',
					alignToTop: true,
				} );
				// Update tooltip width on click
				common.updateTooltipWidth();
			}

			this.dots.forEach( function ( dot ) {
				dot.addEventListener( 'click', function ( e ) {
					e.stopPropagation();

					const hasActiveClass = jQuery( this )
						.parent( '.shpimg__dot-wrap' )
						.hasClass( 'shpimg__dot-wrap--active' );
					const tooltips =
						document.querySelectorAll( '.shpimg__tooltip' );
					tooltips.forEach( function ( tooltip ) {
						tooltip.style.cssText = '';
					} );

					if ( hasActiveClass ) {
						handleRemoveActiveClass( jQuery( this ) );
					} else {
						handleAddActiveClass( jQuery( this ) );
					}
				} );
			} );
		},
		closeTooltipExternalClick() {
			// If the user clicks anywhere outside the currently active tooltip, close it
			// by removing shpimg__dot-wrap--active
			document.addEventListener( 'mouseup', ( e ) => {
				const isTargetInsideTooltip = Boolean(
					this.dotWraps.some( ( wrap ) => wrap.contains( e.target ) )
				);

				if ( ! isTargetInsideTooltip ) {
					this.dotWraps.forEach( function ( wrap ) {
						wrap.classList.remove( 'shpimg__dot-wrap--active' );
					} );
					this.tooltips.forEach( function ( tooltip ) {
						tooltip.style.cssText = '';
					} );
				}
			} );
		},
		init( contexts ) {
			this.contexts = contexts;
			this.dots = utils.getContextsElementsByClassName(
				contexts,
				'shpimg__dot'
			);
			this.dotWraps = utils.getContextsElementsByClassName(
				contexts,
				'shpimg__dot-wrap'
			);
			this.tooltips = utils.getContextsElementsByClassName(
				contexts,
				'shpimg__tooltip'
			);
			this.activeClickToggleBehavior();
			this.closeTooltipExternalClick();
		},
	};

	/**
	 * All desktop functionality.
	 */
	const desktop = {
		dotWraps: null,
		/**
		 * The HTMLDivElement[] for the .shpimg elements. Thus the oppertatig contexts.
		 *
		 * @since 1.0.0
		 */
		contexts: [],
		activeHoverToggleBehavior() {
			// Control toggle on desktop
			Array.from( this.dotWraps ).forEach( function ( wrap ) {
				wrap.addEventListener( 'mouseenter', function () {
					wrap.classList.add( 'shpimg__dot-wrap--active' );
				} );
				wrap.addEventListener( 'mouseleave', function () {
					wrap.classList.remove( 'shpimg__dot-wrap--active' );
				} );
			} );
		},
		selectElementBehavior() {
			// Get all select elements within .shpimg__dot-wrap
			const selectElements = document.querySelectorAll(
				'.shpimg__dot-wrap select'
			);

			// Add mousedown event listener to each select element
			selectElements.forEach( ( selectElement ) => {
				selectElement.addEventListener( 'mousedown', () => {
					// Get non-direct parent element
					const dotWrapElement =
						selectElement.closest( '.shpimg__dot-wrap' );

					// Delay the class change slightly to ensure the console message appears
					setTimeout( () => {
						// Add .shpimg__dot-wrap--active class to dotWrapElement
						dotWrapElement.classList.add(
							'shpimg__dot-wrap--active'
						);
					}, 40 );
				} );
			} );
		},
		handleModalActions() {
			this.contexts.forEach( function ( context ) {
				const shpimgId = context.getAttribute( 'data-shpimg-id' );
				const modal = document.getElementById(
					'shpimg__productModal--' + shpimgId
				);

				// Return if no modal
				if ( ! modal ) return;

				const btn = document.getElementById(
					'shpimg__productModalBtn--' + shpimgId
				);
				const closeBtn = document.getElementById(
					'shpimg__closeProductModal--' + shpimgId
				);

				// Open the modal
				btn.onclick = function () {
					modal.style.display = 'block';
				};

				// Close the modal when the close button is clicked
				closeBtn.onclick = function () {
					modal.style.display = 'none';
				};

				// Close the modal when user clicks outside of it
				window.onclick = function ( event ) {
					if ( event.target == modal ) {
						modal.style.display = 'none';
					}
				};
			} );
		},
		handleModalSetup() {
			this.contexts.forEach( function ( context ) {
				const shpimgId = context.getAttribute( 'data-shpimg-id' );
				const modal = document.getElementById(
					'shpimg__productModal--' + shpimgId
				);

				// Return if no modal
				if ( ! modal ) return;

				const source = document.querySelector(
					'.shpimg_id--' + shpimgId
				);
				const target = document.querySelector(
					'.shpimg_img-clone--' + shpimgId
				);

				const clonedContent = source.cloneNode( true );

				// Remove all elements with the class 'shpimg__tooltip' from the cloned content
				const tooltips =
					clonedContent.querySelectorAll( '.shpimg__tooltip' );
				tooltips.forEach( ( tooltip ) => tooltip.remove() );

				target.appendChild( clonedContent );

				const contexts = utils.getContexts();
				common.init( contexts );
			} );
		},
		init( contexts ) {
			this.contexts = contexts;
			this.dotWraps = utils.getContextsElementsByClassName(
				contexts,
				'shpimg__dot-wrap'
			);
			this.activeHoverToggleBehavior();
			this.selectElementBehavior();
			this.handleModalSetup();
			this.handleModalActions();
		},
	};

	/**
	 * Initialize the Shoppable Image front-end.
	 */
	function init() {
		const contexts = utils.getContexts();

		if ( contexts.length > 0 ) {
			common.init( contexts );
			if ( utils.isTouchEnabled() ) {
				touchDevice.init( contexts );
			} else {
				desktop.init( contexts );
			}
		}
	}

	return {
		init,
	};
} )();
( function () {
	// Initialize the Shoppable Image front-end.
	document.addEventListener( 'DOMContentLoaded', function () {
		window.WPPlugzShoppableImage.init();
	} );
} )();
