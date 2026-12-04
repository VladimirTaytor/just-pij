<script>
  let { portableText } = $props()
  let author = $derived(portableText.value.author)
</script>

{#if author}
  <span>{author.name}</span>
{/if}
