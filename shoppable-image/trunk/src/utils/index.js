import axios from 'axios'
import { parse } from "@wordpress/block-serialization-default-parser"

/**
 * Makes a get request to the PostTypes endpoint.
 *
 * @returns {AxiosPromise<any>}
 */
export const getPostTypes = () => axios.get('/wp-json/wp/v2/types')

/**
 * Makes a get request to the desired post type and builds the query string based on an object.
 *
 * @param {string|boolean} restBase - rest base for the query.
 * @param {object} args
 * @returns {AxiosPromise}
 */
export const getPosts = ({ restBase = false, ...args }) => {
	const queryString = Object.keys(args).map(arg => `${arg}=${args[arg]}`).join('&')

	return axios
    .get(`/wp-json/wp/v2/${restBase}?${queryString}&_embed`)
    .catch(error => error)
}

/**
 * 
 * @param {*} obj 
 * @param {*} prefix 
 * @returns 
 */
export function serialize (obj, prefix) {
  var str = [],
    p
  for (p in obj) {
    if (obj.hasOwnProperty(p)) {
      var k = prefix ? prefix + "[" + p + "]" : p,
        v = obj[p]
      str.push((v !== null && typeof v === "object") ?
        serialize(v, k) :
        encodeURIComponent(k) + "=" + encodeURIComponent(v))
    }
  }
  return str.join("&")
}

/**
 * 
 * @param {*} str 
 * @returns 
 */
export const replaceNewBlankSpaceChar = (str = '') => str.replace(/&nbsp/g, ' ')

/**
 * Get the featured media from the post object.
 * @param {{WordPress Post Object}} post 
 * @param {number} index
 * @returns {number}
 */
export const getPostMedia = (post = {}, index = 0) => {
  const embedded = post._embedded
  if (embedded && embedded.hasOwnProperty('wp:featuredmedia'))
    return embedded['wp:featuredmedia'][index]
  return undefined
}

/**
 * Get the featured media Id from the post object.
 * @param {{WordPress Post Object}} post 
 * @param {number} index
 * @returns {number}
 */
export const getPostMediaId = (post = {}, index = 0) => {
  const media = getPostMedia(post, index)
  if (media)
    return media?.id
  return undefined
}

/**
 * 
 * @param {*} post 
 * @returns 
 */
export const getPostRenderedTitle = (post) => post?.title?.rendered

/**
 * 
 * @param {*} raw 
 * @param {*} attr 
 * @returns 
 */
export const parseFor = (raw, attr, all = false) => {
	if (!raw || !attr) 
		return null
  try {
		const parsed = parse(raw)
    if (all)
      return parsed
    
		return parsed[0].attrs[attr]
	} catch(e) {
		console.error(e)
	}
}