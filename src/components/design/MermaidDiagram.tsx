import { useEffect, useRef } from "react";
import mermaid from "mermaid";

interface MermaidDiagramProps {
  chart: string;
  id?: string;
  className?: string;
}

// Initialize mermaid with configuration
mermaid.initialize({
  startOnLoad: true,
  theme: "default",
  securityLevel: "loose",
  fontFamily: "Inter, system-ui, sans-serif",
  fontSize: 14,
  themeVariables: {
    primaryColor: "#3b82f6",
    primaryTextColor: "#1f2937",
    primaryBorderColor: "#2563eb",
    lineColor: "#6b7280",
    secondaryColor: "#8b5cf6",
    tertiaryColor: "#ec4899",
  },
});

export const MermaidDiagram = ({ chart, id, className = "" }: MermaidDiagramProps) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartId = id || `mermaid-${Math.random().toString(36).substr(2, 9)}`;

  useEffect(() => {
    const renderChart = async () => {
      if (chartRef.current && chart) {
        try {
          // Clear previous content
          chartRef.current.innerHTML = "";

          // Create a temporary div for mermaid to render into
          const tempDiv = document.createElement("div");
          tempDiv.innerHTML = chart;

          // Render the diagram
          const { svg } = await mermaid.render(chartId, chart);

          // Set the rendered SVG
          if (chartRef.current) {
            chartRef.current.innerHTML = svg;
          }
        } catch (error) {
          console.error("Error rendering Mermaid diagram:", error);
          if (chartRef.current) {
            chartRef.current.innerHTML = `<div class="text-red-600 p-4">Error rendering diagram</div>`;
          }
        }
      }
    };

    renderChart();
  }, [chart, chartId]);

  return (
    <div
      ref={chartRef}
      className={`mermaid-diagram overflow-x-auto p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 ${className}`}
    />
  );
};
