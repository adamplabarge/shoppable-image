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
    ColorPicker,
    RadioControl
} from '@wordpress/components'
import { render, useState, useEffect } from '@wordpress/element'
import { __ } from '@wordpress/i18n'
import "./admin.scss"

const ShoppableImageAdminPage = () => {

    const settings = new api.models.Settings()

    const [dot, setDotOption] = useState('one')
    const [icon, setIconOption] = useState('one')

    const [dotColor, setDotColor] = useState('##fff')
    const [iconColor, setIconColor] = useState('#000')

    const [isLoading, setIsLoading] = useState(false)

    const getOptions = () => {

        setIsLoading(true)

        settings.fetch()
            .then((res) => {
                const selectedDot = res['wpplugz_shoppable_image_dot_global']
                const selectedIcon = res['wpplugz_shoppable_image_dot_icon_global']
                const selectedDotColor = res['wpplugz_shoppable_image_dot_color_global']
                const selectedIconColor = res['wpplugz_shoppable_image_dot_icon_color_global']

                setDotOption(selectedDot)
                setIconOption(selectedIcon)
                setDotColor(selectedDotColor)
                setIconColor(selectedIconColor)

                setIsLoading(false)
            })
            .catch(console.error)
    }

    const handleSaveOptions = () => {

        const settings = new api.models.Settings({
            ['wpplugz_shoppable_image_dot_global']: dot,
            ['wpplugz_shoppable_image_dot_icon_global']: icon,
            ['wpplugz_shoppable_image_dot_color_global']: dotColor,
            ['wpplugz_shoppable_image_dot_icon_color_global']: iconColor,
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
            {
                isLoading ? <Spinner /> : (
                    
                        <div className="shoppable-image-plugin__main">
                            <RadioControl
                                label="Dot type"
                                help="Select the dot type"
                                selected={dot}
                                options={[
                                    { label: 'Option One', value: 'one' },
                                    { label: 'Option Two', value: 'two' },
                                    { label: 'Option Three', value: 'three' },
                                ]}
                                onChange={setDotOption}
                            />
                            <hr />
                            <RadioControl
                                label="Icon type"
                                help="Select the icon type"
                                selected={icon}
                                options={[
                                    { label: 'Option One', value: 'one' },
                                    { label: 'Option Two', value: 'two' },
                                    { label: 'Option Three', value: 'three' },
                                ]}
                                onChange={setIconOption}
                            />
                            <hr />
                            <ColorPicker
                                color={dotColor}
                                onChange={setDotColor}
                                enableAlpha
                                defaultValue={dotColor}
                            />
                            <hr />
                            <ColorPicker
                                color={iconColor}
                                onChange={setIconColor}
                                enableAlpha
                                defaultValue={iconColor}
                            />
                            <hr />
                            <Button variant="primary" onClick={handleSaveOptions}>
                                {__('Save', 'shoppable-image')}
                            </Button>
                        </div>
                        )
            }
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