import { useBlockProps } from "@wordpress/block-editor";
import View from '../View'

const Save = (props) => {
	const { attributes } = props;
	return <div {...useBlockProps.save()}>
		<View  {...attributes} />
	</div>;
};

export default Save;
