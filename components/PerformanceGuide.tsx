
import React from 'react';

interface Strategy {
  title: string;
  metric: string;
  description: string;
  icon: string;
  details: string[];
}

const strategies: Strategy[] = [
  {
    title: "Parallelism & Concurrency",
    metric: "15% Speedup",
    description: "Maximizing throughput by running concurrent tasks across compute nodes.",
    icon: "fa-solid fa-arrows-split-up-and-left",
    details: [
      "Set ADF 'ForEach' activity to non-sequential (isSequential: false)",
      "Configure 'parallelCopies' property in Copy activities (range 2-32)",
      "Scale Integration Runtime (IR) nodes to handle concurrent executions"
    ]
  },
  {
    title: "Data Partitioning",
    metric: "10% Speedup",
    description: "Reducing data scanned during read operations via logical and physical grouping.",
    icon: "fa-solid fa-border-all",
    details: [
      "Implement ADLS Gen2 YYYY/MM/DD directory structure",
      "Use Spark partition pruning to skip irrelevant data files",
      "Hash-partition large tables in Synapse to avoid data skew"
    ]
  },
  {
    title: "Advanced Indexing",
    metric: "20% Query Speedup",
    description: "Optimizing the retrieval layer for high-speed analytical queries.",
    icon: "fa-solid fa-list-check",
    details: [
      "Deploy Clustered Columnstore Indexes (CCI) for fact tables",
      "Update statistics regularly to ensure optimal query execution plans",
      "Implement materialized views for frequent complex aggregations"
    ]
  },
  {
    title: "Compression & Format",
    metric: "5% Speedup",
    description: "Minimizing I/O overhead with high-density file formats.",
    icon: "fa-solid fa-file-contract",
    details: [
      "Standardize on Parquet format for optimized columnar storage",
      "Use Snappy compression for balanced CPU usage and size",
      "Implement Delta Lake for ACID compliance and faster small-file handling"
    ]
  }
];

const PerformanceGuide: React.FC = () => {
  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {strategies.map((s, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition-all border-l-4 border-l-azure">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-azure/10 rounded-xl flex items-center justify-center text-azure">
                <i className={`${s.icon} text-xl`}></i>
              </div>
              <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-100">
                {s.metric}
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">{s.title}</h3>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed">{s.description}</p>
            <ul className="space-y-3">
              {s.details.map((detail, idx) => (
                <li key={idx} className="flex items-start text-xs text-slate-600">
                  <i className="fa-solid fa-check text-azure mt-1 mr-3"></i>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2">
          <h4 className="text-xl font-bold">Total Performance Gain</h4>
          <p className="text-slate-400 text-sm">Combined optimization results from production benchmarks.</p>
        </div>
        <div className="flex items-baseline space-x-2">
          <span className="text-6xl font-black text-azure">30%</span>
          <span className="text-xl font-bold text-slate-500">Reduction</span>
        </div>
      </div>
    </div>
  );
};

export default PerformanceGuide;
