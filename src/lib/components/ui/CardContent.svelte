<script lang="ts">
  let className = '';
  export { className as class };
</script>

<div class="card-content {className}">
  <slot />
</div>

<style>
  .card-content {
    @apply px-6 py-5;
  }
</style>
