<svelte:head>
  <title>Just Pij - Donate</title>
</svelte:head>
<script>
  import { format } from '../../i18n.js'
  import Socials from '../../components/Socials.svelte'
</script>
<style>
</style>

<h1>{$format('donate.title')}</h1>

<div>
  <p>{$format('donate.description')}</p>
  <ul>
    <li><p>{@html $format('donate.mono', { values: { monoCard: '4441114450652274' }})}</p></li>
    <li><p>{@html $format('donate.kofi', { values: { kofiUrl: 'https://ko-fi.com/justpij' }})}</p></li>
  </ul>
  <Socials/>
</div>
