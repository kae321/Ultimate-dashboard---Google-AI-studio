import React, { useState, useEffect } from 'react';
import { loadWebhooks, saveWebhooks } from '../services/integrationService';
import { WebhookConfig } from '../types';
import { Save, Link, CheckCircle } from 'lucide-react';

const IntegrationSettings: React.FC = () => {
  const [config, setConfig] = useState<WebhookConfig>({
    googleSheets: '',
    notion: '',
    clickUp: '',
    googleCalendar: '',
    googleDrive: '',
    n8nOrchestrator: ''
  });
  
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const loaded = loadWebhooks();
    if (loaded) setConfig(loaded);
  }, []);

  const handleChange = (key: keyof WebhookConfig, value: string) => {
    setConfig(prev => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    saveWebhooks(config);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-lg font-bold text-white neon-text">SYSTEM INTEGRATION MATRIX</h2>
        <p className="text-xs text-secondary mt-1">Status of MCP (Model Context Protocol) Servers and active Orchestrators.</p>
      </div>

      <div className="space-y-4">
        {Object.keys(config).map((key) => (
          <div key={key} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center p-4 glass-panel group hover:border-neonCyan transition-all">
            <div className="flex items-center gap-2 text-sm font-mono text-secondary uppercase group-hover:text-neonCyan">
                <Link size={14} />
                {key.replace(/([A-Z])/g, ' $1').trim()}
            </div>
            <div className="col-span-2 flex items-center gap-2">
                <input 
                    type="url" 
                    value={config[key as keyof WebhookConfig]}
                    onChange={(e) => handleChange(key as keyof WebhookConfig, e.target.value)}
                    placeholder="https://mcp.instance/..."
                    className="w-full bg-black/50 border border-white/10 px-3 py-2 text-xs font-mono text-primary focus:border-neonCyan focus:outline-none focus:shadow-[0_0_10px_rgba(6,182,212,0.3)] transition-all rounded"
                />
                {config[key as keyof WebhookConfig] && <CheckCircle size={16} className="text-neonGreen" />}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end pt-4">
        <button 
            onClick={handleSave}
            className="flex items-center gap-2 bg-neonCyan/20 border border-neonCyan/50 text-neonCyan px-6 py-2 text-sm font-bold hover:bg-neonCyan hover:text-black transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)]"
        >
            <Save size={16} />
            {saved ? 'CONFIGURATION SAVED' : 'SAVE CONFIGURATION'}
        </button>
      </div>
    </div>
  );
};

export default IntegrationSettings;