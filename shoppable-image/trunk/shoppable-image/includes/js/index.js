window.ShoppableImage = (function ($) {
	function init() {
		console.log("Shoppable Image init. Two?");

		function getIsAboveViewPort(el) {
			const rect = el.getBoundingClientRect();
			return rect.top >= 0;
		}

		// Calculate width of tooltip
		const shpimgElements = document.getElementsByClassName("shpimg");
		const updateWidth = debounce(function () {
			[...shpimgElements].forEach(function (element) {
				// Get image width and height
				const imgWidth = element.offsetWidth;
				const imgHeight = element.offsetHeight;

				// Is image Square, Portrait or Landscape
				/* imgLayout = "square"; // square if neither < or >
				if (imgWidth < imgHeight) {
					imgLayout = "portrait";
				} else if (imgWidth > imgHeight) {
					imgLayout = "landscape";
				} */

				// Calc half imgWidth width to use for min tooltipWidth in clamp
				const halfWidth = imgWidth / 2;

				const tooltipElements =
					element.getElementsByClassName("shpimg__tooltip");
				[...tooltipElements].forEach(function (tooltip) {
					// Get xPos and yPos from tooltip data attribute data-xPos
					const xPos = parseInt(tooltip.getAttribute("data-xpos"), 10);
					const yPos = parseInt(tooltip.getAttribute("data-ypos"), 10);

					const isAboveViewPort = getIsAboveViewPort(tooltip);

					if (isAboveViewPort) {
						//
					}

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
					tooltip.style.transform =
						"translate(" + translateX + ", " + translateY + ")";

					// If tooltipWidth is a certain width, add or remove class of grid for horizontal tooltip layout
					// not used - done in PHP now based on whether to display image
					/* if (tooltipWidth > 50) {
					tooltip.classList.add("grid");
				} else {
					tooltip.classList.remove("grid");
				} */
				});
			});
		}, 250);
		updateWidth();
		window.addEventListener("resize", updateWidth);

		// Check if touchscreen - checking by User Agent isn't reliable
		function is_touch_enabled() {
			return (
				"ontouchstart" in window ||
				navigator.maxTouchPoints > 0 ||
				navigator.msMaxTouchPoints > 0
			);
		}

		if (is_touch_enabled()) {
			window.onload = function () {
				const shpblImgDot = ".shpimg__dot";

				// Prevent href when on mobile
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
				$(document).ready(function () {
					const shpblImgWrap = ".shpimg__dot-wrap";
					const shpblImgDot = ".shpimg__dot";
					const shpblImgActive = "shpimg__dot-wrap--active";
					const shpblToolTip = "shpimg__tooltip";

					$(shpblImgDot).click(function (e) {
						var tooltips = $(".shpimg__tooltip");
						tooltips.css("opacity", "");
						tooltips.css("visibility", "");

						e.stopPropagation();
						if ($(this).parent(shpblImgWrap).hasClass(shpblImgActive)) {
							$(this).parent(shpblImgWrap).removeClass(shpblImgActive);
							$(this)
								.siblings("." + shpblToolTip)
								.css({
									opacity: "0",
									visibility: "hidden",
								});
						} else {
							$(shpblImgWrap).removeClass(shpblImgActive);
							$(this).parent(shpblImgWrap).addClass(shpblImgActive);
							$(this)
								.siblings("." + shpblToolTip)
								.css({
									opacity: "1",
									visibility: "visible",
								});

							var tooltip = $(this).parent().find(".shpimg__tooltip");

							$(tooltip).get(0).scrollIntoView({
								behavior: "smooth",
								block: "center",
							});
						}
					});
				});
				// If user clicks anywhere outside the currently active tooltip, close it
				// by removing shpimg__dot-wrap--active
				$(document).mouseup(function (e) {
					var container = $(".shpimg__dot-wrap");

					if (!container.is(e.target) && container.has(e.target).length === 0) {
						container.removeClass("shpimg__dot-wrap--active");
						var tooltip = $(".shpimg__tooltip");
						tooltip.css("opacity", "");
						tooltip.css("visibility", "");
						/* if (tooltip.css("opacity") === "1") {
							tooltip.css("opacity", "");
						}
						if (tooltip.css("visibility") === "visible") {
							tooltip.css("visibility", "");
						} */
					}
				});
			};
		} else {
			// Control toggle on desktop
			$(".shpimg__dot-wrap").hover(
				function () {
					$(this).addClass("shpimg__dot-wrap--active", 30);
				},
				function () {
					$(this).removeClass("shpimg__dot-wrap--active", 30);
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

					// Add .shpimg__dot-wrap--active class to dotWrapElement
					//dotWrapElement.classList.add("shpimg__dot-wrap--active");

					// Log a message to the console
					console.log(
						`Select element clicked. Adding .shpimg__dot-wrap--active class to parent element.`
					);

					// Delay the class change slightly to ensure the console message appears
					setTimeout(() => {
						// Add .shpimg__dot-wrap--active class to dotWrapElement
						dotWrapElement.classList.add("shpimg__dot-wrap--active");
					}, 50);
				});
			});
		}

		// Debounce
		function debounce(fn, ms) {
			let timeout;
			return function () {
				clearTimeout(timeout);
				timeout = setTimeout(() => fn.apply(this, arguments), ms);
			};
		}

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
		//const child = document.querySelector(".shpimg__tooltip");
		//child.scrollIntoView({ block: "center" });
		// Center tooltip on mobile
		/* if (/Mobi/.test(navigator.userAgent)) {
			const observer = new MutationObserver((mutations) => {
				mutations.forEach((mutation) => {
					if (mutation.attributeName === "class") {
						const parent = document.querySelector(".shpimg__dot-wrap--active");
						const child = parent.querySelector(".shpimg__tooltip");
						child.scrollIntoView({ block: "center" });
					}
				});
			});

			observer.observe(document.body, { attributes: true });
		} */
	}

	return {
		init: init,
		version: 0.1,
	};
})(jQuery);
