import api from '@wordpress/api'
import {
    Button,
    Icon,
    Panel,
    PanelBody,
    PanelRow,
    Placeholder,
    SelectControl,
    Spinner,
    TextControl,
    ToggleControl,
    RadioControl 
} from '@wordpress/components'
import { render , useState, useEffect } from '@wordpress/element'
import { __ } from '@wordpress/i18n'
import "./admin.scss"

const ShoppableImageAdminPage = () => {

    const settings = new api.models.Settings()

    const [ option, setOption ] = useState( 'one' )
    const [ isLoading, setIsLoading ] = useState(false)

    const getOptions = () => {

        setIsLoading(true)

        settings.fetch()
            .then((res) => {
                const selectedDotType = res['wpplugz_shoppable_image_plugin_dot_type']

                if (selectedDotType) {
                    setOption(selectedDotType)
                }
                
                setIsLoading(false)
            })
            .catch(console.error)
    }

    const handleSaveOptions = () => {

        const settings = new api.models.Settings({
            [ 'wpplugz_shoppable_image_plugin_dot_type' ]: option,
        })
        
        settings.save()
    }
    
    useEffect(() => {
        getOptions()
    }, [])

    return (
        <>
            <div className="shoppable-image-plugin__header">
                <div className="shoppable-image-plugin__container">
                    <div className="shoppable-image-plugin__title">
                        <h1>{__('Shoppable Image Plugin Settings', 'shoppable-image')} <Icon icon="admin-plugins" /></h1>
                    </div>
                </div>
            </div>
            <div className="shoppable-image-plugin__main">
                <RadioControl
                    label="Dot type"
                    help="Select the dot type"
                    selected={ option }
                    options={ isLoading ? [
                        { label: <Spinner />, value: null }
                    ] : [
                        { label: 'Option One', value: 'one' },
                        { label: 'Option Two', value: 'two' },
                        { label: 'Option Three', value: 'three' },
                    ] }
                    onChange={ ( value ) => setOption( value ) }
                />
                <hr />
                <Button variant="primary" onClick={handleSaveOptions}>
                    {__('Save', 'shoppable-image')}
                </Button>
            </div>
        </>
    )
}

document.addEventListener('DOMContentLoaded', () => {
    const htmlOutput = document.getElementById('shoppable-image-settings')

    if (htmlOutput) {
        render(
            <ShoppableImageAdminPage />,
            htmlOutput
        )
    }
})