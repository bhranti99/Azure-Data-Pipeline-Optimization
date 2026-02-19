
import React from 'react';

const GovernanceSecurity: React.FC = () => {
  const sections = [
    {
      title: "Data Governance & Compliance",
      icon: "fa-solid fa-scale-balanced",
      items: [
        { label: "GDPR Compliance", desc: "Automated data retention and 'right-to-be-forgotten' workflows using directory partitioning." },
        { label: "Data Masking", desc: "Dynamic Data Masking (DDM) at the SQL layer to protect PII from non-authorized users." },
        { label: "Sensitivity Labeling", desc: "Integration with Microsoft Purview for automated data classification." }
      ]
    },
    {
      title: "Identity & Access (IAM)",
      icon: "fa-solid fa-user-shield",
      items: [
        { label: "Role-Based Access (RBAC)", desc: "Least-privilege access using Azure AD Groups for ADF and Storage access." },
        { label: "Managed Identities", desc: "Passwordless authentication between ADF, Key Vault, and Synapse." },
        { label: "VNet Integration", desc: "Private Endpoints to ensure data never traverses the public internet." }
      ]
    },
    {
      title: "Encryption & Protection",
      icon: "fa-solid fa-lock",
      items: [
        { label: "Encryption at Rest", desc: "Azure Storage SSE with Customer-Managed Keys (CMK) stored in Azure Key Vault." },
        { label: "Encryption in Transit", desc: "Enforced TLS 1.2+ for all data movement across integration runtimes." },
        { label: "Key Vault Integration", desc: "Centralized secret management for all connection strings and API keys." }
      ]
    }
  ];

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {sections.map((section, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col h-full">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 bg-azure/10 text-azure rounded-xl flex items-center justify-center">
                <i className={`${section.icon} text-xl`}></i>
              </div>
              <h3 className="font-bold text-slate-800 text-lg">{section.title}</h3>
            </div>
            <div className="space-y-6 flex-1">
              {section.items.map((item, iidx) => (
                <div key={iidx} className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-700">{item.label}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-800 flex items-center">
              <i className="fa-solid fa-chart-line text-azure mr-3"></i>
              Unified Logging via Azure Monitor
            </h3>
            <p className="text-sm text-slate-500">Diagnostic logging and custom metrics for proactive pipeline monitoring.</p>
          </div>
          <div className="mt-4 md:mt-0 px-4 py-2 bg-azure text-white text-xs font-bold rounded-lg shadow-azure/20 shadow-lg">
            LOG ANALYTICS ENABLED
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-900 rounded-xl p-6 font-mono text-xs text-blue-300 overflow-x-auto border border-slate-700">
            <p className="text-slate-500 mb-2">// KQL Query for Pipeline Errors</p>
            <p>ADFActivityRun</p>
            <p>| where Status == 'Failed'</p>
            <p>| summarize Count=count() by ActivityName, ErrorMessage</p>
            <p>| order by Count desc</p>
          </div>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-emerald-500"></div>
              <p className="text-sm text-slate-600"><strong>Diagnostic Settings:</strong> All ADF activity, pipeline, and trigger logs streamed to Log Analytics.</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-azure"></div>
              <p className="text-sm text-slate-600"><strong>Custom Alerts:</strong> Integration with Azure Action Groups for real-time email/SMS notifications on failure.</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-amber-500"></div>
              <p className="text-sm text-slate-600"><strong>Performance Insights:</strong> Visualization of bottleneck activities using Azure Workbook dashboards.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GovernanceSecurity;
