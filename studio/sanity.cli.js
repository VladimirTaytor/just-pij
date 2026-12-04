import { defineCliConfig } from 'sanity/cli'
import project from './project.json'

export default defineCliConfig({ api: project })
