// Default is to load in Admin and Front-end.
// wp_dequeue_script('wp-plugz-editor-block-script') in admin.
// Does not load for admin.

window.ShoppableImage = (function () {

	const VERSION = 0.1
	const UPDATE_TOOLTIP_DEBOUNCE_TIME = 250

	// Debounce
	function debounce(fn, ms) {
		let timeout;
		return function () {
			clearTimeout(timeout);
			timeout = setTimeout(() => fn.apply(this, arguments), ms);
		};
	}

	// Todo: change to getIsOutSideViewPort() 
	// return { top: bool, right: bool, bottom: bool, left: bool }
	// https://github.com/adamplabarge/shoppable-image/issues/1
	function getIsAboveViewPort(el) {
		const rect = el.getBoundingClientRect();
		return rect.top >= 0;
	}

	// Check if touchscreen - checking by User Agent isn't reliable
	function isTouchEnabled() {
		return (
			"ontouchstart" in window ||
			navigator.maxTouchPoints > 0 ||
			navigator.msMaxTouchPoints > 0
		);
	}

	// Calculate width of tooltip
	const updateTooltipWidth = debounce(function () {
		
		// Get all shpimg elements on the page
		const shpimgs = document.querySelectorAll(".shpimg");
		
		shpimgs.forEach(function (shpimg) {
			const imgWidth = shpimg.offsetWidth;

			// Calc half imgWidth width to use for min tooltipWidth in clamp
			const halfWidth = imgWidth / 2;

			// Get each tooltip inside the shpimg
			const shpimgTooltips = shpimg.querySelectorAll(".shpimg__tooltip");

			shpimgTooltips.forEach(function (tooltip) {
				// Get xPos and yPos from tooltip data attribute data-xPos
				const xPos = parseInt(tooltip.getAttribute("data-xpos"), 10);
				const yPos = parseInt(tooltip.getAttribute("data-ypos"), 10);

				// Calc preferred tooltipWidth
				let tooltipWidth = imgWidth - imgWidth * (xPos / 100);

				// Override tooltipWidth if xPos > 50 - single equation won't work for all xPos values
				if (xPos > 50) {
					tooltipWidth = imgWidth * (xPos / 100);
				}
				tooltipWidth = 0.8 * imgWidth;

				// Set width to clamp for min, preferred, and max tooltipWidth
				tooltip.style.width =
					"clamp(calc(" +
					halfWidth +
					"px - 1.5rem), calc(" +
					tooltipWidth +
					"px - 1.5rem), 350px)";

				// Get dot % distance from left or right
				if (xPos > 50) {
					xPosPcnt = (xPos / imgWidth) * 100;
				}

				// Set transform translate based on dot position
				let translateX = "-" + xPos + "%";

				if (xPos < 10) {
					translateX = "0%";
				} else if (xPos > 90) {
					translateX = "-100%";
				}

				let translateY = "1.2rem";
				
				if (yPos > 50) {
					translateY = "calc(-100% - 1.2rem)";
				}
				
				tooltip.style.transform = "translate(" + translateX + ", " + translateY + ")";

			});
		});
	}, UPDATE_TOOLTIP_DEBOUNCE_TIME);

	function addEventListeners () {
		window.addEventListener("resize", updateTooltipWidth);
	}

	function initMobile () {
		window.onload = function () {
			const shpblImgDot = ".shpimg__dot";

			// Prevent href when on mobile
			// https://github.com/adamplabarge/shoppable-image/issues/2
			Array()
				.slice.call(document.querySelectorAll(shpblImgDot))
				.forEach(function (element, index) {
					element.addEventListener(
						"click",
						function (e) {
							e.preventDefault();
						},
						false
					);
				});

			// Control toggle on mobile through clicking the dot
			jQuery(document).ready(function () {
				const shpblImgWrap = ".shpimg__dot-wrap";
				const shpblImgDot = ".shpimg__dot";
				const shpblImgActive = "shpimg__dot-wrap--active";
				const shpblToolTip = "shpimg__tooltip";

				jQuery(shpblImgDot).click(function (e) {
					e.stopPropagation();

					const hasActiveClass = jQuery(this).parent(shpblImgWrap).hasClass(shpblImgActive)
					const tooltips = jQuery(".shpimg__tooltip");
					tooltips.css("opacity", "");
					tooltips.css("visibility", "");

					const handleRemoveActiveClass = () => {
						jQuery(this).parent(shpblImgWrap).removeClass(shpblImgActive);
						jQuery(this)
							.siblings("." + shpblToolTip)
							.css({
								opacity: "0",
								visibility: "hidden",
							});
					}

					const handleAddActiveClass = () => {
						jQuery(shpblImgWrap).removeClass(shpblImgActive);
						jQuery(this).parent(shpblImgWrap).addClass(shpblImgActive);
						jQuery(this)
							.siblings("." + shpblToolTip)
							.css({
								opacity: "1",
								visibility: "visible",
							});
						
						const tooltip = jQuery(this).parent().find(".shpimg__tooltip");

						jQuery(tooltip).get(0).scrollIntoView({
							behavior: "smooth",
							block: "center",
						});
					}

					if (hasActiveClass) {
						handleRemoveActiveClass();
					} else {
						handleAddActiveClass();
					}
				});
			});
			// If user clicks anywhere outside the currently active tooltip, close it
			// by removing shpimg__dot-wrap--active
			jQuery(document).mouseup(function (e) {
				const shpimgs = jQuery(".shpimg__dot-wrap");
				const isTargetInsideTooltip = Boolean(shpimgs.has(e.target).length)

				if (!isTargetInsideTooltip) {
					shpimgs.removeClass("shpimg__dot-wrap--active");
					const tooltip = jQuery(".shpimg__tooltip");
					tooltip.css("opacity", "");
					tooltip.css("visibility", "");
				}
			});
		};
	}

	function initDesktop () {
		// Control toggle on desktop
		jQuery(".shpimg__dot-wrap").hover(
			function () {
				jQuery(this).addClass("shpimg__dot-wrap--active", 30);
			},
			function () {
				jQuery(this).removeClass("shpimg__dot-wrap--active", 30);
			}
		);

		// Get all select elements within .shpimg__dot-wrap
		const selectElements = document.querySelectorAll(
			".shpimg__dot-wrap select"
		);

		// Add mousedown event listener to each select element
		selectElements.forEach((selectElement) => {
			selectElement.addEventListener("mousedown", () => {
				// Get non-direct parent element
				const dotWrapElement = selectElement.closest(".shpimg__dot-wrap");

				// Delay the class change slightly to ensure the console message appears
				setTimeout(() => {
					// Add .shpimg__dot-wrap--active class to dotWrapElement
					dotWrapElement.classList.add("shpimg__dot-wrap--active");
				}, 40);
			});
		});
	}

	function handleWooCommerceResetVariations () {
		// WooCommerce sets an inline visibility:visible to a.reset_variations - the 'clear' link -  once an attribute is selected for a variable product. If the user closes the tooltip a.reset_variations retains visibility:visible. Though not actually visible on screen, this visibility triggers the hover for the tooltip when the mouse hovers where the 'clear' link would appear in the tooltip, opening the tooltip when the mouse is not over the dot. This watches for any a.reset_variations that changes to visibility:visible and changes it to visibility:inherit.
		const resetVariations = document.querySelectorAll("a.reset_variations");
		resetVariations.forEach((resetVariation) => {
			const observer = new MutationObserver((mutations) => {
				mutations.forEach((mutation) => {
					if (mutation.attributeName === "style") {
						const visibility = resetVariation.style.visibility;

						if (visibility === "visible") {
							resetVariation.style.visibility = "inherit";
						}
					}
				});
			});
			observer.observe(resetVariation, { attributes: true });
		});
	}

	function init () {
		console.log("Init Shoppable Image")

		addEventListeners();

		if (isTouchEnabled()) {
			initMobile();
		} else {
			initDesktop();
		}

		updateTooltipWidth();

		handleWooCommerceResetVariations();
	}

	return {
		init: init,
		version: VERSION,
	};
})();

