<script>
  import { PortableText } from '@portabletext/svelte'
  import serializers from '../../../components/serializers.js'
  import Link from '../../../components/Link.svelte'
  import {urlFor} from '../../../helpers/image'
  import Button from '../../../components/Button.svelte'
  import { format } from '../../../i18n.js'

  let { data } = $props()
  let post = $derived(data.post)
</script>

<style>
  h1 {
    font-weight: bold;
  }

  .content :global(h2) {
    font-size: 24px;
    font-weight: 600;
  }

  .content :global(h3) {
    font-size: 20px;
    font-weight: 600;
  }

  .content :global(img) {
    display: block;
    max-width: 100%;
  }

  .content :global(figure) {
    margin: 0;
  }

  .content :global(ul) {
    line-height: 1.5;
  }

  .content :global(li) {
    margin: 0 0 0.5em 0;
  }

  .content {
    font-size: 18px;
  }

  .listen {
    display: flex;
    margin-bottom: 25px;
    margin-top: 25px;

    align-items: center;
  }

  .cover-image {
    background-image: var(--bg-image);
    width: 256px;
    height: 256px;
    position: absolute;
    top: 25px;
    left: 25px;

    box-shadow: var(--primary__color) 5px 5px 15px;
  }

  .cover-background {
    background: url('/images/back.png') center center no-repeat;
    background-size: contain;
    filter: blur(1px);
    width: 256px;
    height: 256px;
    padding: 25px;
  }

  .cover-container {
    position: relative;
    margin-right: 25px;
  }

  .spotify, .youtube {
    font-size: 20px;
    font-weight: 500;
  }

  .spotify {
    color: #1ED760;
  }

  .youtube {
    color: #E15246;
  }

  .title-container {
    display: flex;
    align-items: center;
  }

  .title-container h1 {
    flex-grow: 1;
  }

  @media (max-width: 580px) {
    .listen {
      flex-direction: column;
    }

    .cover-container {
      margin: 0 0 25px;
    }
  }
</style>

<svelte:head>
  <title>{`Just Pij - ${post.title}`}</title>
</svelte:head>

<div class="title-container">
  <h1>{post.title}</h1>
  <Button type="link" onclick={() => history.back()}>{$format('podcast.back')}</Button>
</div>

<div class="listen">
  <div class="container">
    <div class="cover-container">
      <div class="cover-background"></div>
      {#if post.mainImage?.asset}
        <div class="cover-image" style:--bg-image={`url(${urlFor(post.mainImage).width(256).height(256).auto('format').url()})`}></div>
      {/if}
    </div>
  </div>
  <div class="links-container">
    {#if post.spotifyLink}
      <p class="spotify"><Link type="external" href={post.spotifyLink}>{$format('podcast.listenSpotify')}</Link></p>
    {/if}
    {#if post.youtubeLink}
      <p class="youtube"><Link type="external" href={post.youtubeLink}>{$format('podcast.listenYoutube')}</Link></p>
    {/if}
    <div class="metadata">
      <p>Кількість треків: {post.playlistSize}</p>
      <p>Тривалість: {post.playlistDuration}</p>
    </div>
  </div>
</div>
<div class="content">
  <PortableText value={post.body ?? []} components={serializers} />
</div>
