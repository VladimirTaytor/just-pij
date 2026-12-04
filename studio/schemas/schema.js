import author from './documents/author.js'
import category from './documents/category.js'
import post from './documents/post.js'
import siteSettings from './documents/siteSettings.js'
import authorReference from './objects/authorReference.js'
import bioPortableText from './objects/bioPortableText.js'
import bodyPortableText from './objects/bodyPortableText.js'
import coverImage from './objects/coverImage.js'
import excerptPortableText from './objects/excerptPortableText.js'
import mainImage from './objects/mainImage.js'

export default [
  siteSettings,
  post,
  category,
  author,
  mainImage,
  coverImage,
  authorReference,
  bodyPortableText,
  bioPortableText,
  excerptPortableText,
]
