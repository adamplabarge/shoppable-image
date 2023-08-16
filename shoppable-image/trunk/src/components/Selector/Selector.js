import { useState } from 'react'
import { useSelect } from '@wordpress/data';
import { useBlockProps } from '@wordpress/block-editor';
import { SHOPPABLE_IMAGE_POST_TYPE } from '../../constants';
import { Spinner, Icon, Tooltip } from '@wordpress/components';
import { store as coreDataStore } from '@wordpress/core-data';
import { parse } from "@wordpress/block-serialization-default-parser";
import { __ } from '@wordpress/i18n'
import { TEXT_DOMAIN } from "../../constants";
import Search from '../Search';
import './selector.scss'

const Selector = (props) => {
 
  const { attributes, setAttributes } = props
  const {
    shoppableImagePostId = 0,
    shoppableImageMediaId = 0
  } = attributes

  const handleSelect = (page) => {
    const id = page?.id
    const [ parsed ] = parse(page?.content?.raw);
    const { attrs } = parsed 

    setAttributes({
      shoppableImagePostId: parseInt(id),
      shoppableImageMediaId: parseInt(attrs.mediaId)
    })

    setShowSearch(false)
  }

  const [searchTerm, setSearchTerm] = useState('');
  // if image there is a selected postId, set to false as default
  const [showSearch, setShowSearch] = useState(!Boolean(shoppableImagePostId))

  const { shoppableImages, hasResolved } = useSelect(
    (select) => {
      if (!searchTerm) {
        return {
          shoppableImages: null,
          hasResolved: false
        }
      }
      const query = {};
      if (searchTerm) {
        query.search = searchTerm;
      }
      const selectorArgs = ['postType', SHOPPABLE_IMAGE_POST_TYPE, query];
      return {
        shoppableImages: select(coreDataStore).getEntityRecords(
          ...selectorArgs
        ),
        hasResolved: select(coreDataStore).hasFinishedResolution(
          'getEntityRecords',
          selectorArgs
        ),
      };
    },
    [searchTerm]
  );

  const { shoppableImage, hasResolved: shoppableImageHasResolved, shoppableImageMedia } = useSelect(
    (select) => {

      if (!shoppableImagePostId)
        return {
          shoppableImage: null,
          hasResolved: false
        }

      const selectorArgs = ['postType', SHOPPABLE_IMAGE_POST_TYPE, shoppableImagePostId];
      return {
        shoppableImage: select(coreDataStore).getEntityRecord(
          ...selectorArgs
        ),
        hasResolved: select(coreDataStore).hasFinishedResolution(
          'getEntityRecords',
          selectorArgs
        ),
        shoppableImageMedia: select(coreDataStore).getMedia(shoppableImageMediaId)
      }
    },
    [shoppableImagePostId]
  );

  const handleToggleSearch = () => {
    setShowSearch(!showSearch)
  }

  const blockProps = useBlockProps();
  
  if (shoppableImagePostId && !shoppableImage) {
    return <>
      <div {...blockProps}>
        <div>{__("Shoppable Image", TEXT_DOMAIN)}</div>
        <div><Spinner /></div>
      </div>
    </>
  }

  const showSelectedImage = !showSearch && shoppableImagePostId && shoppableImage

  return (
    <div {...blockProps}>
      <div className="shpimg__shoppable-image-selector">
        <div className="shpimg__label">
          {__("Shoppable Image", TEXT_DOMAIN)}
        </div>
        <div className="shpimg__selected-shpimg-label">
          {shoppableImage?.title?.raw}
        </div>
        {
          showSelectedImage ? <>
            <div className="shpimg__selected-post">
              <div className="shpimg__toggle-search">
                <Tooltip text={__("Search for Shoppable Image", TEXT_DOMAIN)}>
                  <Icon style={{cursor: 'pointer'}} icon="search" onClick={handleToggleSearch} />
                </Tooltip>
              </div>
              <div className="shpimg__selected-post-img">
                <img className={`wp-image-${shoppableImageMediaId}`} src={shoppableImageMedia?.source_url} alt={`${shoppableImage?.title?.raw} selected Shoppable Image`} />
              </div>
            </div>
          </> : <>
          <div className="shpimg__select-post-search">
            <Search
              onChange={setSearchTerm}
              onClick={handleSelect}
              term={searchTerm}
              hasResolved={hasResolved || shoppableImageHasResolved}
              data={shoppableImages}
              placeholder={__("Search for Shoppable Image", TEXT_DOMAIN)}
            />
          </div>
          </>
        }
      </div>
    </div>
  );
}

export default Selector