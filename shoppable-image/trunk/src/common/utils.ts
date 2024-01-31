import axios from 'axios'
import { parse } from "@wordpress/block-serialization-default-parser"

/**
 * Makes a get request to the desired post type and builds the query string based on an object.
 */
export const getPosts = ({ restBase = false, ...args }) => {
	const queryString = Object.keys(args).map(arg => `${arg}=${args[arg]}`).join('&')

	return axios
    .get(`/wp-json/wp/v2/${restBase}?${queryString}&_embed`)
    .catch(error => error)
}


interface Post {
  id: number
  _embedded?: object
  title: {
    rendered?: string
  }
}

interface PostMedia {
  id: number
}

interface iGetPostMedia extends Post {
  _embedded: {
    'wp:featuredmedia': PostMedia[]
  }
}
/**
 * Get the featured media from the post object.
 */
export const getPostMedia = (post:iGetPostMedia, index: number) => {
  if ('wp:featuredmedia' in post._embedded) {
    return post._embedded['wp:featuredmedia'][index]
  }
  return undefined
}

/**
 * Get the featured media Id from the post object.
 */
export const getPostMediaId = (post:Post, index = 0) => {
  const media = getPostMedia(<iGetPostMedia>post, index)
  if (media)
    return media.id
  return undefined
}

/**
 * 
 * @param {*} post 
 * @returns 
 */
export const getPostRenderedTitle = (post: Post) => post?.title?.rendered

/**
 * 
 * @param {*} raw 
 * @param {*} attr 
 * @returns 
 */
export const parseFor = (raw: string, attr: string, all = false) => {
	if (!raw || !attr) 
		return null
  try {
		const parsed = parse(raw)
    if (all)
      return parsed
    
    if (parsed[0]) {
      const attrs = parsed[0]['attr']
      if (attr in attrs)
        return attrs[attr]
    }

	} catch(e) {
		console.error(e)
	}
}