<script lang="ts">
  let className = '';
  export { className as class };
</script>

<div class="card-header {className}">
  <slot />
</div>

<style>
  .card-header {
    @apply px-6 py-5 border-b border-border;
  }
</style>
