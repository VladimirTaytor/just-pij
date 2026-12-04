<script>
  import { afterNavigate } from '$app/navigation'
  import { page } from '$app/state'
  import Nav from '../components/Nav.svelte'

  let { children } = $props()
  const measurementId = 'G-C7K44ZGB8H'

  if (import.meta.env.PROD && typeof window !== 'undefined') {
    window.dataLayer ??= []
    function gtag() {
      window.dataLayer.push(arguments)
    }

    gtag('js', new Date())
    gtag('config', measurementId, { send_page_view: false })
    afterNavigate(() => gtag('event', 'page_view', {
      page_location: window.location.href,
      page_title: document.title,
    }))
  }
</script>

<svelte:head>
  {#if import.meta.env.PROD}
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-C7K44ZGB8H"></script>
  {/if}
</svelte:head>

<Nav segment={page.url.pathname.split('/')[1]} />

<main>
  {@render children()}
</main>

<style>
  main {
    position: relative;
    max-width: 56em;
    background-color: white;
    padding: 2em;
    margin: 0 auto;
    box-sizing: border-box;
  }
</style>
