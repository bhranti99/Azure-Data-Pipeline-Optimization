
import React, { useState } from 'react';

interface Transformation {
  id: string;
  name: string;
  stage: 'Ingestion' | 'Bronze' | 'Silver' | 'Gold';
  details: string[];
  description: string;
}

const transformations: Transformation[] = [
  {
    id: 't1',
    name: 'Raw Ingestion',
    stage: 'Ingestion',
    description: 'Heterogeneous extraction from source systems.',
    details: ['Source connectivity check', 'Schema drift detection', 'Parallel copy (16 threads)']
  },
  {
    id: 't2',
    name: 'Bronze Landing',
    stage: 'Bronze',
    description: 'Immutable raw data storage in ADLS Gen2.',
    details: ['Watermark timestamping', 'Ingestion metadata injection', 'Identity folder partitioning']
  },
  {
    id: 't3',
    name: 'Silver Refinement',
    stage: 'Silver',
    description: 'Schema enforcement and data quality cleansing.',
    details: ['Null value replacement', 'Regex PII masking', 'Datatype casting', 'Deduplication']
  },
  {
    id: 't4',
    name: 'Gold Aggregation',
    stage: 'Gold',
    description: 'Business logic application for downstream BI.',
    details: ['Dimensional modeling', 'Materialized aggregations', 'CCI Index optimization']
  }
];

const DataLineage: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(transformations[0].id);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Data Lineage & Traceability</h3>
          <p className="text-sm text-slate-500">Trace transformations from raw source to business insights.</p>
        </div>
        <div className="bg-azure/10 text-azure px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
          Interactive Flow
        </div>
      </div>

      <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8 py-10">
        {/* Connection Line Background */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 hidden lg:block z-0"></div>
        
        {transformations.map((t, idx) => (
          <div key={t.id} className="relative z-10 w-full lg:w-1/4">
            <button
              onClick={() => setActiveId(t.id)}
              className={`w-full group text-left transition-all duration-300 transform ${
                activeId === t.id ? 'scale-105' : 'hover:scale-102'
              }`}
            >
              <div className={`
                flex flex-col items-center p-6 rounded-2xl border-2 transition-all
                ${activeId === t.id 
                  ? 'bg-azure border-azure text-white shadow-xl shadow-azure/20' 
                  : 'bg-white border-slate-100 text-slate-600 hover:border-azure/30'}
              `}>
                <div className={`
                  w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors
                  ${activeId === t.id ? 'bg-white/20' : 'bg-slate-50 text-azure group-hover:bg-azure/10'}
                `}>
                  <span className="font-bold">{idx + 1}</span>
                </div>
                <h4 className="font-bold text-sm text-center mb-1">{t.name}</h4>
                <p className={`text-[10px] text-center ${activeId === t.id ? 'text-blue-100' : 'text-slate-400'}`}>
                  {t.stage} Stage
                </p>
              </div>
            </button>
            
            {/* Mobile/Tablet Arrow */}
            {idx < transformations.length - 1 && (
              <div className="flex justify-center my-4 lg:hidden">
                <i className="fa-solid fa-chevron-down text-slate-300"></i>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Detail Pane */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 bg-slate-50 rounded-2xl p-8 border border-slate-100">
        <div className="md:col-span-1 space-y-4">
          <div className="flex items-center space-x-2 text-azure">
            <i className="fa-solid fa-wand-magic-sparkles"></i>
            <span className="text-xs font-bold uppercase tracking-widest">Logic Overview</span>
          </div>
          <h5 className="text-2xl font-bold text-slate-800">
            {transformations.find(t => t.id === activeId)?.name}
          </h5>
          <p className="text-sm text-slate-500 leading-relaxed">
            {transformations.find(t => t.id === activeId)?.description}
          </p>
        </div>
        
        <div className="md:col-span-2">
          <div className="flex items-center space-x-2 text-slate-400 mb-4">
            <i className="fa-solid fa-list-check"></i>
            <span className="text-xs font-bold uppercase tracking-widest">Active Transformations</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {transformations.find(t => t.id === activeId)?.details.map((detail, idx) => (
              <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-azure"></div>
                <span className="text-sm font-medium text-slate-700">{detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataLineage;
