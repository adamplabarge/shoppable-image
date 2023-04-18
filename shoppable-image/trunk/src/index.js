/**
 * Registers a new block provided a unique name and an object defining its behavior.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/
 */
import { registerBlockType } from "@wordpress/blocks";
import "./style.scss";

/**
 * Internal dependencies
 */
import Edit from "./components/Edit";
import metadata from "./block.json";

registerBlockType(metadata.name, {
	title: "Shoppable Image",
	attributes: {
		// the post id of the selected Shoppable-Image
		shoppableImagePostId: {
			type: "number",
			default: 0,
		},
		// the Shoppable-Image overlay dots
		dots: [
			{
				id: {
					type: "number",
					default: 1,
				},
				productId: {
					type: "number",
					default: 0,
				},
				shortName: "string",
				x: {
					type: "number",
					default: 0,
				},
				y: {
					type: "number",
					default: 0,
				},
				showImage: {
					type: "boolean",
					default: true,
				},
				showDescription: {
					type: "boolean",
					default: false,
				},
				showSku: {
					type: "boolean",
					default: false,
				},
			},
		],
		// the Shoppable-Image media id
		mediaId: {
			type: "number",
			default: 0,
		},
		// the Shoppable-Image media url
		mediaUrl: {
			type: "string",
			default: "",
		},
		mediaPaddingBottom: {
			type: "number",
			default: 0,
		},
	},
	icon: {
		src: (
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18">
				<path d="m1.25,0h15.5c.69,0,1.25.56,1.25,1.25v15.5c0,.69-.56,1.25-1.25,1.25H1.25c-.69,0-1.25-.56-1.25-1.25V1.25C0,.56.56,0,1.25,0Zm14.75,16V2H2v14h14ZM7.5,5c0-.82-.67-1.5-1.5-1.5s-1.5.68-1.5,1.5.68,1.5,1.5,1.5,1.5-.68,1.5-1.5Zm7.5-1v10c0,.55-.45,1-1,1H4c-.55,0-1-.45-1-1v-7c2,0,1.68,1.91,3.68,1.91s3-5,8.32-4.91Zm-.88,5.14c0-.82-.67-1.5-1.5-1.5s-1.5.68-1.5,1.5.68,1.5,1.5,1.5,1.5-.68,1.5-1.5Zm-3,3c0-.82-.67-1.5-1.5-1.5s-1.5.68-1.5,1.5.68,1.5,1.5,1.5,1.5-.68,1.5-1.5Z" />
			</svg>
		),
	},
	/**
	 * @see ./edit.js
	 */
	edit: Edit,
});
