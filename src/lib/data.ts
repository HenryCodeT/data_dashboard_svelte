import { csvParse } from 'd3';
import type { Sale } from './types';

export async function loadSalesData(): Promise<Sale[]> {
  try {
    console.log('Fetching sales data from /data/sales.csv...');
    const response = await fetch('/data/sales.csv');

    if (!response.ok) {
      console.error('Failed to fetch CSV:', response.status, response.statusText);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const text = await response.text();
    console.log('CSV text loaded, first 100 chars:', text.substring(0, 100));

    const data = csvParse(text, (d: any) => ({
      month: d.month as string,
      value: +d.value!,
      category: d.category as string,
    }));

    console.log('Parsed data:', data);
    console.log('Total records:', data.length);

    return data as Sale[];
  } catch (error) {
    console.error('Error loading sales data:', error);
    throw error;
  }
}

export function filterByCategory(data: Sale[], category: string): Sale[] {
  if (category === 'All') return data;
  return data.filter(d => d.category === category);
}

export function aggregateByMonth(data: Sale[]): Sale[] {
  const monthMap = new Map<string, number>();
  
  data.forEach(d => {
    const current = monthMap.get(d.month) || 0;
    monthMap.set(d.month, current + d.value);
  });

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  return months.map(month => ({
    month,
    value: monthMap.get(month) || 0,
    category: 'All'
  }));
}
