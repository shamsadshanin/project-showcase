export interface CopilotResponse {
  reply: string;
  mode: string;
  timestamp: string;
  error?: string;
}

export const apiService = {
  async getHealth() {
    const res = await fetch('/api/health');
    return res.json();
  },

  async login(email?: string, password?: string) {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return res.json();
  },

  async getInstalledPacks(): Promise<{ installedPacks: string[] }> {
    const res = await fetch('/api/marketplace/installed');
    return res.json();
  },

  async togglePack(packId: string, action: 'install' | 'uninstall') {
    const res = await fetch('/api/marketplace/toggle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ packId, action }),
    });
    return res.json();
  },

  async getFiles() {
    const res = await fetch('/api/files');
    return res.json();
  },

  async createFile(fileData: { name: string; type: 'file' | 'folder'; parentId?: string | null; content?: string }) {
    const res = await fetch('/api/files', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fileData),
    });
    return res.json();
  },

  async deleteFile(id: string) {
    const res = await fetch(`/api/files/${id}`, { method: 'DELETE' });
    return res.json();
  },

  async runWorkflow(workflowId: string, testPayload?: any) {
    const res = await fetch('/api/automation/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ workflowId, testPayload }),
    });
    return res.json();
  },

  async queryCopilot(prompt: string, mode: 'general' | 'sql' | 'summary' | 'automation' = 'general', activePackContext?: string): Promise<CopilotResponse> {
    const res = await fetch('/api/ai/copilot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, mode, activePackContext }),
    });
    return res.json();
  },

  async getSystemStats() {
    const res = await fetch('/api/system/stats');
    return res.json();
  },
};
