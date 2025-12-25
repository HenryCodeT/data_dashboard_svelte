<script lang="ts">
  export let value: string = '';
  export let options: { value: string; label: string }[] = [];
  export let id: string | undefined = undefined;
  let className = '';
  export { className as class };
</script>

<select bind:value {id} class="select {className}">
  {#each options as option}
    <option value={option.value}>{option.label}</option>
  {/each}
</select>

<style>
  .select {
    @apply w-full rounded-md border border-border bg-background px-3 py-2 text-sm
           font-body text-foreground transition-colors
           focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2
           hover:border-accent cursor-pointer;
  }
</style>
