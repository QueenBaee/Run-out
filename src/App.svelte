<script lang="ts">
  import { onMount } from 'svelte';
  import { getYouTubeApiKey } from './lib/api/youtube';

  onMount(() => {
    getYouTubeApiKey();
  });
</script>

<main class="setup-page">
  <h1>Run-OutApp</h1>
  <p>Setup OK — Stage 0 project scaffold is ready.</p>
</main>
