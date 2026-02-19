
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const PipelineVisualizer: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = 1000;
    const height = 400;
    
    const nodes = [
      { id: 'Sources', x: 80, y: 200, label: 'CSV / API / SQL', type: 'source' },
      { id: 'ADF', x: 220, y: 200, label: 'ADF Ingestion', type: 'orchestrator' },
      { id: 'Bronze', x: 380, y: 200, label: 'Bronze (Raw)', type: 'lake' },
      { id: 'Databricks', x: 540, y: 200, label: 'Transformations', type: 'compute' },
      { id: 'Silver', x: 700, y: 200, label: 'Silver (Clean)', type: 'lake' },
      { id: 'Gold', x: 900, y: 200, label: 'Gold (Synapse)', type: 'lake' }
    ];

    const links = [
      { source: nodes[0], target: nodes[1] },
      { source: nodes[1], target: nodes[2] },
      { source: nodes[2], target: nodes[3] },
      { source: nodes[3], target: nodes[4] },
      { source: nodes[4], target: nodes[5] }
    ];

    // Marker for arrows
    svg.append('defs').append('marker')
      .attr('id', 'arrow')
      .attr('viewBox', '0 -5 10 10')
      .attr('refX', 30)
      .attr('refY', 0)
      .attr('markerWidth', 5)
      .attr('markerHeight', 5)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-5L10,0L0,5')
      .attr('fill', '#94a3b8');

    // Draw Links
    svg.selectAll('line')
      .data(links)
      .enter()
      .append('line')
      .attr('x1', d => d.source.x)
      .attr('y1', d => d.source.y)
      .attr('x2', d => d.target.x)
      .attr('y2', d => d.target.y)
      .attr('stroke', '#cbd5e1')
      .attr('stroke-width', 2)
      .attr('marker-end', 'url(#arrow)');

    // Draw Nodes
    const nodeGroups = svg.selectAll('g.node')
      .data(nodes)
      .enter()
      .append('g')
      .attr('transform', d => `translate(${d.x},${d.y})`);

    nodeGroups.append('rect')
      .attr('width', 130)
      .attr('height', 50)
      .attr('x', -65)
      .attr('y', -25)
      .attr('rx', 8)
      .attr('fill', d => {
        if (d.type === 'source') return '#f1f5f9';
        if (d.type === 'orchestrator') return '#0078d4';
        if (d.type === 'compute') return '#e11d48'; // Databricks Red
        return '#0ea5e9'; // Azure Blue
      })
      .attr('stroke', '#00000010');

    nodeGroups.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', 5)
      .attr('fill', d => d.type === 'source' ? '#475569' : '#ffffff')
      .attr('font-size', '11px')
      .attr('font-weight', '600')
      .text(d => d.label);

  }, []);

  return (
    <div className="w-full overflow-x-auto bg-slate-50 rounded-2xl p-8 border border-slate-200">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Production Medallion Architecture</h3>
          <p className="text-sm text-slate-500">End-to-end data flow with automated validation layers</p>
        </div>
        <div className="flex space-x-4">
            <span className="flex items-center text-xs font-medium text-slate-600">
                <span className="w-3 h-3 bg-azure rounded mr-2"></span> Storage
            </span>
            <span className="flex items-center text-xs font-medium text-slate-600">
                <span className="w-3 h-3 bg-rose-600 rounded mr-2"></span> Compute
            </span>
        </div>
      </div>
      <svg ref={svgRef} width="1000" height="400" viewBox="0 0 1000 400" className="mx-auto" />
    </div>
  );
};

export default PipelineVisualizer;
