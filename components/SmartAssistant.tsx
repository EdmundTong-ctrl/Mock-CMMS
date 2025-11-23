import React, { useState } from 'react';
import { Sparkles, AlertTriangle, CheckSquare, Wrench, Loader2, Cpu } from 'lucide-react';
import { WorkOrder, AISuggestion } from '../types';
import { analyzeMaintenanceIssue } from '../services/geminiService';

interface SmartAssistantProps {
  workOrder: WorkOrder;
}

const SmartAssistant: React.FC<SmartAssistantProps> = ({ workOrder }) => {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<AISuggestion | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await analyzeMaintenanceIssue(workOrder.assetName, workOrder.description);
      if (result) {
        setSuggestion(result);
      } else {
        setError("Could not generate analysis. Please check API key or try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  if (!suggestion && !loading) {
    return (
      <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-8 flex flex-col items-center justify-center text-center border border-indigo-100">
        <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-indigo-200">
          <Sparkles className="text-white" size={24} />
        </div>
        <h3 className="text-lg font-bold text-indigo-900 mb-2">Smart Diagnosis Assistant</h3>
        <p className="text-indigo-700/80 max-w-md mb-6">
          Use AI to analyze the issue description, identify root causes, and generate a safety checklist automatically.
        </p>
        <button 
          onClick={handleAnalyze}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-sm hover:shadow flex items-center gap-2"
        >
          <Cpu size={18} />
          Analyze Issue with Gemini
        </button>
        {error && <p className="text-red-500 mt-4 text-sm">{error}</p>}
      </div>
    );
  }

  if (loading) {
    return (
      <div className="h-64 flex flex-col items-center justify-center bg-slate-50 rounded-xl border border-slate-200 border-dashed">
        <Loader2 className="animate-spin text-indigo-600 mb-3" size={32} />
        <p className="text-slate-500 font-medium animate-pulse">Analyzing equipment history and manuals...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Diagnosis Header */}
      <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100">
        <div className="flex items-start gap-4">
          <div className="mt-1 p-2 bg-indigo-100 rounded-lg text-indigo-700">
            <Sparkles size={20} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-indigo-900 mb-1">AI Diagnosis</h3>
            <p className="text-indigo-800 leading-relaxed">
              {suggestion?.diagnosis}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Action Plan */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center gap-2">
            <CheckSquare className="text-green-600" size={18} />
            <h4 className="font-semibold text-slate-700">Recommended Actions</h4>
          </div>
          <div className="p-4">
            <ul className="space-y-3">
              {suggestion?.recommendedSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <input type="checkbox" className="mt-1 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Safety & Parts */}
        <div className="space-y-6">
          <div className="bg-red-50 rounded-xl border border-red-100 overflow-hidden">
            <div className="bg-red-100/50 px-4 py-3 border-b border-red-100 flex items-center gap-2">
              <AlertTriangle className="text-red-600" size={18} />
              <h4 className="font-semibold text-red-900">Safety Precautions</h4>
            </div>
            <div className="p-4">
              <ul className="space-y-2">
                {suggestion?.safetyPrecautions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-red-800">
                    <span className="block w-1.5 h-1.5 mt-1.5 rounded-full bg-red-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center gap-2">
              <Wrench className="text-orange-600" size={18} />
              <h4 className="font-semibold text-slate-700">Potential Parts Needed</h4>
            </div>
            <div className="p-4">
              <div className="flex flex-wrap gap-2">
                {suggestion?.requiredParts.map((part, idx) => (
                  <span key={idx} className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-orange-50 text-orange-700 border border-orange-100">
                    {part}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartAssistant;
