import "./admin.scss"
import { Icon } from '@wordpress/components';
import {
    Fragment,
    render,
    Component,
} from '@wordpress/element';
import { __ } from '@wordpress/i18n';

class App extends Component {
    constructor() {
        super( ...arguments );
    }

    render() {
        return (
            <Fragment>
                <div className="shoppable-image-plugin__header">
                    <div className="shoppable-image-plugin__container">
                        <div className="shoppable-image-plugin__title">
                            <h1>{ __( 'Shoppable Image Plugin Settings', 'shoppable-image' ) } <Icon icon="admin-plugins" /></h1>
                        </div>
                    </div>
                </div>
                <div className="shoppable-image-plugin__main"></div>
            </Fragment>
        )
    }
}

document.addEventListener( 'DOMContentLoaded', () => {
    const htmlOutput = document.getElementById( 'shoppable-image-settings' );

    if ( htmlOutput ) {
        render(
            <App />,
            htmlOutput
        );
    }
})