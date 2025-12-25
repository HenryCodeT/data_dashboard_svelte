<script lang="ts">
  let className = '';
  export { className as class };
</script>

<div class="card {className}">
  <slot />
</div>

<style>
  .card {
    @apply rounded-lg border border-border bg-background shadow-sm;
  }
</style>
