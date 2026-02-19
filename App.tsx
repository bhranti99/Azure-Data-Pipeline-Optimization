
import React, { useState } from 'react';
import PipelineAdvisor from './components/PipelineAdvisor';

const App: React.FC = () => {
  const [activeFile, setActiveFile] = useState('adf/pipelines/ingest_pipeline.json');
  
  const files = [
    { name: 'adf/pipelines/ingest_pipeline.json', language: 'json', icon: 'fa-solid fa-code-merge' },
    { name: 'databricks/notebooks/bronze_to_silver.py', language: 'python', icon: 'fa-brands fa-python' },
    { name: 'sql/indexing_strategy.sql', language: 'sql', icon: 'fa-solid fa-database' },
    { name: 'cicd/azure-pipelines.yml', language: 'yaml', icon: 'fa-solid fa-rocket' },
    { name: 'README.md', language: 'markdown', icon: 'fa-solid fa-book' }
  ];

  const getFileContent = (path: string) => {
    if (path.includes('ingest_pipeline')) return `{\n    "name": "PL_Ingest_Enterprise_Data",\n    "properties": {\n        "parallelCopies": 16,\n        "enableStaging": true,\n        "logSettings": { "enableCopyActivityLog": true }\n    }\n}`;
    if (path.includes('bronze_to_silver')) return `# PySpark GDPR Masking\ndef mask_pii(df):\n    return df.withColumn("Email", F.regexp_replace("Email", r".*@", "masked@"))\n\ndf.write.format("delta").partitionBy("Year", "Month").save(output_path)`;
    if (path.includes('indexing_strategy')) return `-- Optimization Strategy\nCREATE CLUSTERED COLUMNSTORE INDEX CCI_FactSales ON dw.FactSales;\n\n-- RLS Policy\nCREATE SECURITY POLICY SalesFilter...`;
    if (path.includes('azure-pipelines')) return `trigger:\n  - main\n\nstages:\n- stage: Build\n- stage: Deploy_Dev\n- stage: Deploy_Prod`;
    return `# Azure Data Pipeline Optimization\nAchieved 30% performance gain through parallelism and CCI indexing.`;
  };

  return (
    <div className="h-screen flex flex-col bg-slate-900 text-slate-300 font-sans">
      {/* Header */}
      <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-950">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-azure rounded-lg flex items-center justify-center text-white">
            <i className="fa-solid fa-server text-sm"></i>
          </div>
          <h1 className="font-bold text-white tracking-tight text-lg">Enterprise<span className="text-azure">Pipeline</span>Workspace</h1>
        </div>
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-2 text-[10px] font-bold bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
            <span>Production Active</span>
          </span>
          <div className="h-4 w-px bg-slate-800"></div>
          <button className="text-slate-400 hover:text-white transition-colors">
            <i className="fa-brands fa-github text-lg"></i>
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-72 border-r border-slate-800 flex flex-col bg-slate-900">
          <div className="p-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-800/50">Solution Explorer</div>
          <nav className="flex-1 overflow-y-auto pt-2">
            {files.map(file => (
              <button
                key={file.name}
                onClick={() => setActiveFile(file.name)}
                className={`w-full text-left px-4 py-3 flex items-center space-x-3 transition-colors ${
                  activeFile === file.name ? 'bg-azure/10 text-white border-r-2 border-azure' : 'hover:bg-slate-800 text-slate-400'
                }`}
              >
                <i className={`${file.icon} w-5 text-center ${activeFile === file.name ? 'text-azure' : 'text-slate-500'}`}></i>
                <span className="text-[11px] font-mono truncate">{file.name}</span>
              </button>
            ))}
          </nav>
          
          <div className="p-6 bg-slate-950 border-t border-slate-800">
            <h4 className="text-[10px] font-bold text-slate-500 mb-4 uppercase tracking-widest">Efficiency Metrics</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-bold text-slate-400">THROUGHPUT</span>
                <span className="text-azure font-black text-sm">+30%</span>
              </div>
              <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-azure w-[30%]"></div>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-bold text-slate-400">AVAILABILITY</span>
                <span className="text-emerald-400 font-black text-sm">99.9%</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Editor Area */}
        <main className="flex-1 flex flex-col bg-[#0d1117]">
          <div className="h-9 bg-slate-950 flex items-center px-4 border-b border-slate-800">
            <div className="bg-[#161b22] px-4 h-full flex items-center border-t border-x border-slate-800 text-[11px] font-mono text-azure">
               {activeFile.split('/').pop()}
            </div>
          </div>
          <div className="flex-1 overflow-auto p-8 font-mono text-xs leading-relaxed">
            <pre className="text-blue-100/80">
              {getFileContent(activeFile)}
            </pre>
          </div>
        </main>

        {/* Right Sidebar - System Intelligence */}
        <aside className="w-96 border-l border-slate-800 flex flex-col bg-slate-900">
          <div className="p-4 border-b border-slate-800 bg-slate-950 flex justify-between items-center">
             <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Infrastructure Intel</h3>
             <i className="fa-solid fa-shield-halved text-azure text-xs"></i>
          </div>
          <div className="flex-1 flex flex-col p-4 space-y-4 overflow-hidden">
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-[11px] text-slate-400 leading-relaxed font-mono">
              <p className="text-azure font-bold mb-2">// System Analysis</p>
              Environment verified. Parallel execution threads (16) matched to Integration Runtime capacity.
            </div>
            <div className="flex-1 overflow-hidden flex flex-col">
              <PipelineAdvisor />
            </div>
          </div>
        </aside>
      </div>

      {/* Status Bar */}
      <footer className="h-6 bg-azure border-t border-blue-600 flex items-center justify-between px-4 text-[9px] font-bold text-white uppercase tracking-widest">
        <div className="flex space-x-6">
          <span className="flex items-center"><i className="fa-solid fa-code-branch mr-2"></i> branch: main</span>
          <span className="flex items-center"><i className="fa-solid fa-check-double mr-2"></i> environment: verified</span>
        </div>
        <div className="flex space-x-6">
          <span>Encoding: UTF-8</span>
          <span>Azure Monitor: Synchronized</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
