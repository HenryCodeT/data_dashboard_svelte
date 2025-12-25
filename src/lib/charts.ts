import * as Plot from '@observablehq/plot';
import type { Sale } from './types';

export function createBarChart(data: Sale[], container: HTMLElement) {
  console.log('Creating bar chart with data:', data.length, 'records');
  console.log('Container width:', container.clientWidth);

  const chart = Plot.plot({
    marginLeft: 60,
    marginBottom: 40,
    width: container.clientWidth || 600,
    height: 400,
    style: {
      fontFamily: 'Crimson Pro, serif',
      fontSize: '14px',
    },
    x: {
      label: null,
      tickSize: 0,
    },
    y: {
      label: 'Revenue ($)',
      grid: true,
      labelAnchor: 'center',
    },
    marks: [
      Plot.barY(data, {
        x: 'month',
        y: 'value',
        fill: 'var(--accent)',
        rx: 4,
        tip: true,
      }),
      Plot.ruleY([0]),
    ],
  });

  container.innerHTML = '';
  container.appendChild(chart);
}

export function createLineChart(data: Sale[], container: HTMLElement) {
  console.log('Creating line chart with data:', data.length, 'records');
  console.log('Container width:', container.clientWidth);

  const chart = Plot.plot({
    marginLeft: 60,
    marginBottom: 40,
    width: container.clientWidth || 600,
    height: 300,
    style: {
      fontFamily: 'Crimson Pro, serif',
      fontSize: '14px',
    },
    x: {
      label: null,
      tickSize: 0,
    },
    y: {
      label: 'Revenue ($)',
      grid: true,
      labelAnchor: 'center',
    },
    marks: [
      Plot.lineY(data, {
        x: 'month',
        y: 'value',
        stroke: 'var(--primary)',
        strokeWidth: 2.5,
        curve: 'catmull-rom',
      }),
      Plot.dot(data, {
        x: 'month',
        y: 'value',
        fill: 'var(--primary)',
        r: 4,
        tip: true,
      }),
      Plot.ruleY([0]),
    ],
  });

  container.innerHTML = '';
  container.appendChild(chart);
}
