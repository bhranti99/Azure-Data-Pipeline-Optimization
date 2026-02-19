
import React, { useState } from 'react';
import { TechConfig } from '../types';

const configs: TechConfig[] = [
  {
    id: 'github',
    label: 'Repository Structure',
    language: 'text',
    code: `Azure-Data-Pipeline-Optimization/
├── README.md
├── .gitignore
├── requirements.txt
├── docs/
│   ├── architecture-diagram.png
│   ├── project-overview.md
│   └── data-flow-design.md
├── adf/
│   ├── pipelines/
│   │   ├── ingest_pipeline.json
│   │   ├── transform_pipeline.json
│   │   └── load_pipeline.json
│   ├── datasets/
│   │   ├── source_dataset.json
│   │   └── sink_dataset.json
│   ├── linked_services/
│   │   ├── azure_sql_ls.json
│   │   ├── data_lake_ls.json
│   │   └── rest_api_ls.json
│   └── triggers/
│       └── schedule_trigger.json
├── databricks/
│   ├── notebooks/
│   │   ├── bronze_to_silver.py
│   │   ├── silver_to_gold.py
│   │   └── data_validation.py
│   └── configs/
│       └── cluster_config.json
├── sql/
│   ├── create_tables.sql
│   ├── stored_procedures.sql
│   └── indexing_strategy.sql
├── scripts/
│   ├── data_quality_checks.py
│   ├── logging_framework.py
│   └── incremental_load_logic.py
├── tests/
│   ├── test_data_quality.py
│   ├── test_pipeline_logic.py
│   └── test_sql_validation.sql
└── cicd/
    ├── azure-pipelines.yml
    └── deployment_notes.md`
  },
  {
    id: 'pipeline',
    label: 'Optimization JSON',
    language: 'json',
    code: `{
  "name": "Parallel_Optimization_Copy",
  "properties": {
    "activities": [
      {
        "name": "Massive_Parallel_Ingest",
        "type": "Copy",
        "typeProperties": {
          "source": { "type": "AzureSqlSource", "partitionOption": "PhysicalPartitionsOfTable" },
          "sink": { "type": "ParquetSink", "formatSettings": { "type": "ParquetWriteSettings", "maxRowsPerFile": 1000000 } },
          "parallelCopies": 16,
          "enableStaging": true
        }
      }
    ]
  }
}`
  }
];

const TechnicalDocs: React.FC = () => {
  const [activeTab, setActiveTab] = useState(configs[0].id);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        <div className="flex space-x-2 bg-slate-100 p-1 rounded-xl w-fit">
          {configs.map(config => (
            <button
              key={config.id}
              onClick={() => setActiveTab(config.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === config.id 
                ? 'bg-white text-azure shadow-sm' 
                : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {config.label}
            </button>
          ))}
        </div>
        <div className="bg-slate-900 rounded-2xl p-6 overflow-hidden border border-slate-700 shadow-xl">
          <pre className="text-blue-300 font-mono text-xs overflow-x-auto max-h-[600px] leading-relaxed">
            {configs.find(c => c.id === activeTab)?.code}
          </pre>
        </div>
      </div>
      
      <div className="bg-white p-8 rounded-2xl border border-slate-200 space-y-6">
        <h3 className="font-bold text-slate-800 flex items-center">
            <i className="fa-solid fa-code-branch text-azure mr-3"></i>
            DevOps Best Practices
        </h3>
        <ul className="space-y-4 text-sm text-slate-600">
            <li className="flex items-start">
                <span className="w-5 h-5 rounded bg-azure/10 text-azure flex items-center justify-center mr-3 mt-0.5 font-bold text-xs">1</span>
                <span><strong>Modular Design:</strong> Separate folders for Databricks notebooks and SQL scripts facilitate granular testing.</span>
            </li>
            <li className="flex items-start">
                <span className="w-5 h-5 rounded bg-azure/10 text-azure flex items-center justify-center mr-3 mt-0.5 font-bold text-xs">2</span>
                <span><strong>Unit Testing:</strong> The <code>/tests</code> folder contains SQL validation and Python quality checks integrated into the CI pipeline.</span>
            </li>
            <li className="flex items-start">
                <span className="w-5 h-5 rounded bg-azure/10 text-azure flex items-center justify-center mr-3 mt-0.5 font-bold text-xs">3</span>
                <span><strong>Infrastructure as Code:</strong> Use ARM templates or Terraform for environment parity across Dev/UAT/Prod.</span>
            </li>
        </ul>
        <div className="pt-4 border-t border-slate-100">
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                <p className="text-xs text-blue-700 italic">
                    "Maintain a clean directory structure to enable automated documentation generation and faster onboarding of new data engineers."
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalDocs;
