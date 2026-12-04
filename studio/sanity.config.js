import { codeInput } from '@sanity/code-input'
import { dashboardTool } from '@sanity/dashboard'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import widgets from './dashboardConfig.js'
import structure from './deskStructure.js'
import project from './project.json'
import types from './schemas/schema.js'

export default defineConfig({
  ...project,
  title: 'JustPij Studio',
  plugins: [structureTool({ name: 'desk', structure }), dashboardTool({ widgets }), codeInput()],
  schema: {
    types,
    templates: (templates) => templates.filter(({ schemaType }) => schemaType !== 'siteSettings'),
  },
  document: {
    actions: (actions, { schemaType }) =>
      schemaType === 'siteSettings'
        ? actions.filter(({ action }) => action === 'publish')
        : actions,
  },
})
