import { useState, useEffect } from 'react'
import { useSelect } from "@wordpress/data";
import { Spinner, Tooltip, TextControl, Icon } from '@wordpress/components';
import { WOO_COMMERCE_POST_TYPE } from '../../constants';
import { store as coreDataStore } from '@wordpress/core-data';
import { __ } from '@wordpress/i18n'
import { TEXT_DOMAIN } from "../../constants";
import Search from '../Search';
import "./productSelector.scss";

const ProductSelector = (props) => {

  const {
    id = 0,
    productId = 0,
    shortName = '',
    onChange,
    onRemove
  } = props

  const [searchTerm, setSearchTerm] = useState('')
  const [productTitle, setProductTitle] = useState('')
  const [showSearch, setShowSearch] = useState(productId ? false : true)
  const [localShortName, setLocalShortName] = useState(shortName)

  const handleShortNameChange = (value) => {
    setLocalShortName(value)
  }

  const handleOnBlur = () => {
    onChange(id, productId, localShortName)
  }

  const handleSelectProduct = (item) => {
    const { 
      id: selectedItemId, 
      title: {
        raw: selectedItemTitleRaw
      }
    } = item
    
    onChange(id, selectedItemId, shortName)
    setProductTitle(selectedItemTitleRaw)
    setShowSearch(false)
  }

  const handleOnSearchChange = (value) => {
    setSearchTerm(value)
  }

  const { product, hasResolved: productHasResolved } = useSelect(
    (select) => {

      if (!productId) {
        return {
          product: 0,
          hasResolved: false
        }
      }

      if (productId) {
        const { getEntityRecord } = select("core");
        const selectorArgs = ["postType", WOO_COMMERCE_POST_TYPE, productId]
        return {
          product: getEntityRecord(...selectorArgs),
          hasResolved: select(coreDataStore).hasFinishedResolution(
            'getEntityRecord',
            selectorArgs
          ),
        };
      }
    },
    [productId]
  );

  const { products, hasResolved, skus, skushasResolved } = useSelect(
    (select) => {

      if (!searchTerm) {
        return {
          products: [],
          hasResolved: false
        }
      }

      const searchQuery = {
        orderby: 'title',
        search: searchTerm,
      };

      const metaKeyQuery = {
        orderby: 'title',
        metaKey: '_sku',
        metaValue: searchTerm
      }

      const searchQueryArgs = ['postType', WOO_COMMERCE_POST_TYPE, searchQuery];
      const metaKeyQueryArgs = ['postType', WOO_COMMERCE_POST_TYPE, metaKeyQuery];

      return {
        products: select(coreDataStore).getEntityRecords(
          ...searchQueryArgs
        ),
        hasResolved: select(coreDataStore).hasFinishedResolution(
          'getEntityRecords',
          searchQueryArgs
        ),
        skus: select(coreDataStore).getEntityRecords(
          ...metaKeyQueryArgs
        ),
        skushasResolved: select(coreDataStore).hasFinishedResolution(
          'getEntityRecords',
          metaKeyQueryArgs
        ),
      };
    },
    [searchTerm]
  );

  useEffect(() => {
    if (product?.title?.raw) {
      setProductTitle(product?.title?.raw)
    }
  }, [product])

  const combinedResults = products && skus ? [...products, ...skus] : []

  return (
    <li className="shpimg__dot-list-item">
      <div className="shpimg__dot-item">
        {
          showSearch ? (<>
            <Search
              className="shpimg__dot-item-search"
              onChange={handleOnSearchChange}
              term={searchTerm || productTitle}
              hasResolved={hasResolved && skushasResolved}
              data={combinedResults}
              onClick={handleSelectProduct}
              placeholder={__("Search by product name or skew", TEXT_DOMAIN)}
            />
          </>) : (
            <div className="shpimg__dot-item-item" style={{position: 'relative'}} id={productId}>
              <div className="shpimg__dot-item-remove-dot-icon">
                <Tooltip text={__("Remove Dot", TEXT_DOMAIN)}>
                  <Icon style={{cursor: 'pointer'}} icon="no-alt" onClick={() => onRemove(id)} />
                </Tooltip>
              </div>
              <div>
                <label className="shpimg__dot-item-search-label">{__("Product Dot", TEXT_DOMAIN)} {id}</label>
                {productHasResolved ? <p className="shpimg__dot-item-product-label">{productTitle}</p> : <Spinner />}
              </div>
              <TextControl
                onChange={handleShortNameChange}
                onBlur={handleOnBlur}
                value={localShortName}
                label={__("Shortname", TEXT_DOMAIN)}
              />
            </div>
          )
        }
      </div>
    </li>
  );
}

export default ProductSelector