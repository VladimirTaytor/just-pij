import { MdPerson, MdSettings } from 'react-icons/md'

export const contentMenu = [
  { id: 'siteSettings', title: 'Settings', icon: MdSettings },
  { id: 'post', title: 'Blog posts' },
  { id: 'author', title: 'Authors', icon: MdPerson },
  { id: 'category', title: 'Categories' },
]

export default (S) =>
  S.list()
    .title('Content')
    .items([
      ...contentMenu.map(({ id, title, icon }) => {
        const item = S.listItem().id(id).title(title).schemaType(id)
        return (icon ? item.icon(icon) : item).child(
          id === 'siteSettings'
            ? S.editor().id(id).schemaType(id).documentId(id)
            : S.documentTypeList(id).title(title),
        )
      }),
      ...S.documentTypeListItems().filter(
        (item) => !contentMenu.some(({ id }) => id === item.getId()),
      ),
    ])
