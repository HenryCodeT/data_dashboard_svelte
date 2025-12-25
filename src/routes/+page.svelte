<script lang="ts">
  import { onMount, tick } from 'svelte';
  import Card from '$lib/components/ui/Card.svelte';
  import CardHeader from '$lib/components/ui/CardHeader.svelte';
  import CardContent from '$lib/components/ui/CardContent.svelte';
  import Select from '$lib/components/ui/Select.svelte';
  import { loadSalesData, filterByCategory, aggregateByMonth } from '$lib/data';
  import { createBarChart, createLineChart } from '$lib/charts';
  import type { Sale, Category } from '$lib/types';

  let salesData: Sale[] = [];
  let filteredData: Sale[] = [];
  let aggregatedData: Sale[] = [];
  let selectedCategory: Category = 'All';
  let barChartContainer: HTMLElement;
  let lineChartContainer: HTMLElement;
  let loading = true;

  const categoryOptions = [
    { value: 'All', label: 'All Categories' },
    { value: 'Online', label: 'Online Sales' },
    { value: 'Store', label: 'Store Sales' },
    { value: 'Wholesale', label: 'Wholesale' },
  ];

  onMount(async () => {
    console.log('Component mounted, loading data...');
    salesData = await loadSalesData();
    loading = false;
    await tick(); // Esperar a que el DOM se actualice
    console.log('Loading complete, containers ready:', { barChartContainer, lineChartContainer });
    updateCharts();
  });

  $: if (salesData.length > 0 && !loading) {
    updateCharts();
  }

  $: if (selectedCategory && salesData.length > 0 && !loading) {
    console.log('Selected category changed to:', selectedCategory);
    updateCharts();
  }

  function updateCharts() {
    console.log('updateCharts called, salesData:', salesData.length, 'selectedCategory:', selectedCategory);
    filteredData = filterByCategory(salesData, selectedCategory);
    aggregatedData = aggregateByMonth(filteredData);
    console.log('Aggregated data:', aggregatedData);

    if (barChartContainer) {
      console.log('Creating bar chart...');
      createBarChart(aggregatedData, barChartContainer);
    } else {
      console.warn('Bar chart container not available');
    }
    if (lineChartContainer) {
      console.log('Creating line chart...');
      createLineChart(aggregatedData, lineChartContainer);
    } else {
      console.warn('Line chart container not available');
    }
  }
</script>

<svelte:head>
  <title>Revenue Analytics Dashboard</title>
  <meta name="description" content="Modern data visualization dashboard" />
</svelte:head>

<main class="min-h-screen px-4 py-8 md:px-8 lg:px-16">
  <div class="max-w-7xl mx-auto">
    <!-- Header -->
    <header class="mb-12 opacity-0 animate-fade-in">
      <div class="flex items-end justify-between border-b border-border pb-6">
        <div>
          <h1 class="text-5xl md:text-6xl font-display font-bold text-gradient mb-3">
            Revenue Analytics
          </h1>
          <p class="text-lg text-foreground/70 font-body max-w-2xl">
            A refined visualization of monthly sales performance across distribution channels.
            Explore trends and patterns through interactive data displays.
          </p>
        </div>
        <div class="hidden md:block text-right">
          <div class="text-sm text-foreground/50 font-mono">2024</div>
          <div class="text-xs text-foreground/40 font-mono">Annual Report</div>
        </div>
      </div>
    </header>

    {#if loading}
      <div class="flex items-center justify-center h-96">
        <div class="text-foreground/60 font-body text-lg">Loading data...</div>
      </div>
    {:else}
      <!-- Filter Controls -->
      <div class="mb-8 opacity-0 animate-slide-up animate-delay-100">
        <Card class="bg-muted/30 backdrop-blur-sm">
          <CardContent class="py-6">
            <div class="flex flex-col md:flex-row md:items-center gap-4">
              <label for="category-select" class="text-sm font-display font-semibold text-foreground/80 md:w-32">
                Filter by Channel
              </label>
              <div class="flex-1 max-w-md">
                <Select
                  id="category-select"
                  bind:value={selectedCategory}
                  options={categoryOptions}
                />
              </div>
              <div class="flex gap-4 text-sm font-mono text-foreground/50">
                <div>
                  <span class="text-foreground/40">Total Records:</span>
                  <span class="ml-2 text-accent font-semibold">{filteredData.length}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <!-- Charts Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Bar Chart -->
        <div class="opacity-0 animate-slide-up animate-delay-200">
          <Card class="overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <h2 class="text-2xl font-display font-semibold text-foreground">
                Monthly Distribution
              </h2>
              <p class="text-sm text-foreground/60 mt-1 font-body">
                Revenue breakdown by month
              </p>
            </CardHeader>
            <CardContent>
              <div bind:this={barChartContainer} class="w-full"></div>
            </CardContent>
          </Card>
        </div>

        <!-- Line Chart -->
        <div class="opacity-0 animate-slide-up animate-delay-300">
          <Card class="overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <h2 class="text-2xl font-display font-semibold text-foreground">
                Trend Analysis
              </h2>
              <p class="text-sm text-foreground/60 mt-1 font-body">
                Revenue progression over time
              </p>
            </CardHeader>
            <CardContent>
              <div bind:this={lineChartContainer} class="w-full"></div>
            </CardContent>
          </Card>
        </div>
      </div>

      <!-- Summary Stats -->
      <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-0 animate-slide-up animate-delay-300">
        {#each categoryOptions.slice(1) as category}
          {@const categoryData = filterByCategory(salesData, category.value)}
          {@const total = categoryData.reduce((sum, d) => sum + d.value, 0)}
          <Card class="bg-muted/20 backdrop-blur-sm hover:bg-muted/30 transition-colors">
            <CardContent class="py-6">
              <div class="text-sm font-display font-semibold text-foreground/70 mb-2">
                {category.label}
              </div>
              <div class="text-3xl font-display font-bold text-gradient">
                ${total.toLocaleString()}
              </div>
              <div class="text-xs text-foreground/50 mt-1 font-mono">
                Annual Revenue
              </div>
            </CardContent>
          </Card>
        {/each}
      </div>

      <!-- Footer -->
      <footer class="mt-16 pt-8 border-t border-border opacity-0 animate-fade-in animate-delay-300">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/40">
          <p class="font-body">
            Data visualization powered by Observable Plot & D3.js
          </p>
          <p class="font-mono text-xs">
            Built with SvelteKit & Tailwind CSS
          </p>
        </div>
      </footer>
    {/if}
  </div>
</main>

<style>
  main {
    animation: fadeIn 0.4s ease-out;
  }
</style>
