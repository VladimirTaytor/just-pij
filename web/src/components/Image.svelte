<script>
  import { urlFor } from '../helpers/image.js'

  let { portableText } = $props()
  let image = $derived(portableText.value)
</script>

{#if image.asset}
  <img src={urlFor(image).width(800).auto('format').url()} alt={image.alt || ''} />
{/if}
