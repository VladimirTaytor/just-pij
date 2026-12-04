import {
  DashboardWidgetContainer,
  projectInfoWidget,
  projectUsersWidget,
  sanityTutorialsWidget,
} from '@sanity/dashboard'
import { createElement } from 'react'
import { Link } from 'sanity/router'
import { documentListWidget } from 'sanity-plugin-dashboard-widget-document-list'
import { netlifyWidget } from 'sanity-plugin-dashboard-widget-netlify'
import { contentMenu } from './deskStructure.js'

function ContentLinks() {
  return createElement(
    DashboardWidgetContainer,
    { header: 'Edit your content' },
    createElement(
      'ul',
      null,
      contentMenu.map(({ id, title }) =>
        createElement('li', { key: id }, createElement(Link, { href: `/desk/${id}` }, title)),
      ),
    ),
  )
}

function ProjectLinks() {
  return createElement(
    DashboardWidgetContainer,
    { header: 'Project links' },
    createElement(
      'ul',
      null,
      createElement(
        'li',
        null,
        createElement('a', { href: 'https://github.com/VladimirTaytor/just-pij' }, 'GitHub repo'),
      ),
      createElement('li', null, createElement('a', { href: 'https://justpij.com' }, 'Frontend')),
    ),
  )
}

export default [
  sanityTutorialsWidget(),
  { name: 'structure-menu', component: ContentLinks },
  netlifyWidget({
    description: 'Redeploy the website after publishing documents to update the static pages.',
    sites: [
      {
        buildHookId: '6162b90ea31520128b2a45c6',
        title: 'Sanity Studio',
        name: 'justpij-studio',
        apiId: '603b22e4-4fae-4337-ba2e-b57def1ee54c',
      },
      {
        buildHookId: '6162b90e9d8104abf5d8b22c',
        title: 'Blog Website',
        name: 'pj-podcast',
        apiId: '66241ece-6efc-4781-aa40-d98ed56f9fc3',
      },
    ],
  }),
  projectInfoWidget(),
  { name: 'project-links', component: ProjectLinks },
  projectUsersWidget({ layout: { height: 'auto' } }),
  documentListWidget({
    title: 'Recent blog posts',
    order: '_createdAt desc',
    types: ['post'],
    layout: { width: 'medium' },
  }),
]
