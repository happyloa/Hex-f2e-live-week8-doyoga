<script lang="ts">
  import Icon from './Icon.svelte';
  let { href, label }: { href: string; label: string } = $props();
</script>

<a class="text-link" {href}>{label}<Icon name="arrow" /></a>
