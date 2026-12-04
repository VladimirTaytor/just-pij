import { createImageUrlBuilder } from '@sanity/image-url'
import project from '../../../studio/project.json'

const builder = createImageUrlBuilder(project)

export const urlFor = (source) => builder.image(source)
