<script>
  import { onMount } from 'svelte'
  import Donate from './Donate.svelte'
  import { format, locale, startClient } from '../i18n.js'

  let { segment } = $props()
  let ready = $state(false)
  let nextLocale = $derived($locale === 'uk' ? 'en' : 'uk')

  onMount(() => {
    const stop = startClient()
    ready = true
    return stop
  })
</script>

<style>
	nav {
		border-bottom: 1px solid var(--primary__color_light);
		font-weight: 300;
		padding: 0 1em;
	}

	ul {
		margin: 0;
		padding: 0;
    display: flex;
	}

	/* clearfix */
	ul::after {
		content: '';
		display: block;
		clear: both;
	}

	li {
		display: block;
		float: left;
	}

	.selected {
		position: relative;
		display: inline-block;
	}

	.selected::after {
		position: absolute;
		content: '';
		width: calc(100% - 1em);
		height: 2px;
		background-color: var(--primary__color_dark);
		display: block;
		bottom: -1px;
	}

	a, button {
		text-decoration: none;
		padding: 1em 0.5em;
		display: block;
	}
  button {
    background: none;
    border: 0;
    color: inherit;
    cursor: pointer;
    font: inherit;
  }
</style>
<nav>
  <ul>
    <li><a class:selected={!segment} href="/" aria-current={!segment ? 'page' : undefined}>{$format('nav.home')}</a></li>
    <li><a class:selected={segment === 'episodes'} href="/episodes/">{$format('nav.podcast')}</a></li>
    <li><a class:selected={segment === 'blog'} href="/blog/">{$format('nav.blog')}</a></li>
    <li><a class:selected={segment === 'about'} href="/about/">{$format('nav.about')}</a></li>
    <li style="flex-grow: 1"></li>
    <li>
      <button type="button" disabled={!ready} aria-label={nextLocale === 'uk' ? 'Українська' : 'English'} onclick={() => locale.set(nextLocale)}>
        {$locale === 'uk' ? '🇺🇦' : '🇺🇸'}
      </button>
    </li>
    <li><Donate /></li>
  </ul>
</nav>
