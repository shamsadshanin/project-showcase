import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// In-Memory Storage for OS Kernel State
let installedPacksState = ['pack-healthcare', 'pack-education', 'pack-crm', 'pack-hr', 'pack-accounting'];

let virtualFiles = [
  { id: 'f-1', name: 'Company_Strategy_2026.docx', type: 'file', parentId: null, size: '2.4 MB', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', updatedAt: '2026-07-20 14:30', content: 'SynexOS Multi-Industry Expansion Roadmap & Digital Transformation Plan.' },
  { id: 'f-2', name: 'Q2_Financial_Audit.pdf', type: 'file', parentId: null, size: '8.1 MB', mimeType: 'application/pdf', updatedAt: '2026-07-18 09:15', content: 'Comprehensive Q2 Revenue breakdown showing 28.4% Net Margin across 5 active business units.' },
  { id: 'f-3', name: 'Patient_EHR_Exports', type: 'folder', parentId: null, updatedAt: '2026-07-22 10:00' },
  { id: 'f-4', name: 'EHR_Batch_July.csv', type: 'file', parentId: 'f-3', size: '1.2 MB', mimeType: 'text/csv', updatedAt: '2026-07-22 10:05', content: 'patient_id,name,triage,doctor\nPAT-8091,Eleanor Vance,Critical,Dr. Sarah Jenkins\nPAT-8092,Marcus Sterling,Stable,Dr. Aris Thorne' },
  { id: 'f-5', name: 'System_Logs_Backup.log', type: 'file', parentId: null, size: '450 KB', mimeType: 'text/plain', updatedAt: '2026-07-22 11:30', content: '[SYS-OK] SynexOS Kernel v10.4 initialized.\n[PACK-OK] Healthcare Pack schema mounted.\n[PACK-OK] Education Pack mounted.' },
];

let systemAuditLogs = [
  { id: 'log-1', timestamp: new Date().toISOString(), level: 'INFO', module: 'KERNEL', message: 'SynexOS Kernel v10.4 booted successfully.' },
  { id: 'log-2', timestamp: new Date(Date.now() - 3600000).toISOString(), level: 'SUCCESS', module: 'MARKETPLACE', message: 'Pack "Healthcare Pack v3.4.0" loaded.' },
  { id: 'log-3', timestamp: new Date(Date.now() - 1800000).toISOString(), level: 'SUCCESS', module: 'AUTOMATION', message: 'Workflow "Emergency Triage Alert" executed 84 times.' },
];

// Server-Side Gemini Initialization
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not set. Gemini API calls will fail if invoked.');
  }
  return new GoogleGenAI({
    apiKey: apiKey || 'dummy-key',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// API ROUTES
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    os: 'SynexOS Business Kernel v10.4',
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// Authentication Endpoint
app.post('/api/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  // Default demo enterprise user
  const user = {
    id: 'usr-101',
    name: 'Alexander Pierce',
    email: email || 'alexander.p@synexos.internal',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'SuperAdmin',
    organization: 'Synex Global Enterprise Inc.',
    department: 'Chief Architecture & OS Command',
  };

  res.json({
    token: 'synex_jwt_mock_token_998123',
    user,
  });
});

// Marketplace State Endpoint
app.get('/api/marketplace/installed', (req: Request, res: Response) => {
  res.json({ installedPacks: installedPacksState });
});

app.post('/api/marketplace/toggle', (req: Request, res: Response) => {
  const { packId, action } = req.body; // 'install' or 'uninstall'
  if (action === 'install') {
    if (!installedPacksState.includes(packId)) {
      installedPacksState.push(packId);
      systemAuditLogs.unshift({
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString(),
        level: 'SUCCESS',
        module: 'MARKETPLACE',
        message: `Industry Pack "${packId}" installed dynamically. Database schemas & UI menus generated.`,
      });
    }
  } else if (action === 'uninstall') {
    installedPacksState = installedPacksState.filter((id) => id !== packId);
    systemAuditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      level: 'INFO',
      module: 'MARKETPLACE',
      message: `Industry Pack "${packId}" uninstalled. Mounted resources safely unlinked.`,
    });
  }

  res.json({ success: true, installedPacks: installedPacksState });
});

// Virtual File System API
app.get('/api/files', (req: Request, res: Response) => {
  res.json({ files: virtualFiles });
});

app.post('/api/files', (req: Request, res: Response) => {
  const { name, type, parentId, content, size, mimeType } = req.body;
  const newFile = {
    id: `f-${Date.now()}`,
    name,
    type: type || 'file',
    parentId: parentId || null,
    size: size || '12 KB',
    mimeType: mimeType || 'text/plain',
    content: content || '',
    updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
  };
  virtualFiles.push(newFile);
  res.json({ success: true, file: newFile });
});

app.delete('/api/files/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  virtualFiles = virtualFiles.filter((f) => f.id !== id);
  res.json({ success: true });
});

// Automation Execution API
app.post('/api/automation/run', (req: Request, res: Response) => {
  const { workflowId, testPayload } = req.body;
  const executionId = `exec-${Date.now()}`;
  const logs = [
    { step: 1, type: 'TRIGGER', message: `Trigger event fired for workflow ID: ${workflowId}`, timestamp: new Date().toISOString() },
    { step: 2, type: 'FILTER', message: `Conditions verified successfully against payload parameters.`, timestamp: new Date().toISOString() },
    { step: 3, type: 'ACTION', message: `Action dispatched. Target services updated.`, timestamp: new Date().toISOString() },
    { step: 4, type: 'AI_SYNTHESIS', message: `AI Copilot generated summary report attached to dispatch payload.`, timestamp: new Date().toISOString() },
  ];

  systemAuditLogs.unshift({
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    level: 'SUCCESS',
    module: 'AUTOMATION',
    message: `Workflow ${workflowId} executed successfully (Execution ID: ${executionId}).`,
  });

  res.json({
    executionId,
    status: 'COMPLETED',
    logs,
  });
});

// AI Copilot Endpoint (using Server-Side @google/genai)
app.post('/api/ai/copilot', async (req: Request, res: Response) => {
  try {
    const { prompt, mode, activePackContext } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY environment variable is missing. Please configure it in Settings > Secrets.',
      });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are Synex Intelligence, the AI Copilot built into SynexOS Business Operating System.
You have full real-time access to installed Industry Packs (Healthcare, Education, Restaurant, Retail, CRM, HR, Accounting, Construction, etc.).
Your job is to provide crisp, highly structured, enterprise-grade business insights, SQL queries, automation node recommendations, and data summaries.

When mode is:
- "sql": Generate raw, clean SQL queries based on user request.
- "summary": Provide executive summaries with key highlights and action items.
- "automation": Suggest Zapier/n8n style node workflow steps (Trigger -> Filter -> AI -> Action).
- "general": Answer with professional, direct multi-industry insights.

Keep your responses direct, formatted in clean Markdown, and highly professional.`;

    const fullPrompt = `Mode: ${mode || 'general'}
Context Packs Installed: ${installedPacksState.join(', ')}
Active Focus Context: ${activePackContext || 'Global OS'}
User Prompt: ${prompt}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: fullPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || 'Unable to process query at this time.';

    res.json({
      reply: replyText,
      mode: mode || 'general',
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error('Gemini Copilot Error:', error);
    res.status(500).json({
      error: error.message || 'Failed to call Gemini API',
    });
  }
});

// System Diagnostics API
app.get('/api/system/stats', (req: Request, res: Response) => {
  const memoryUsage = process.memoryUsage();
  res.json({
    cpuLoad: (Math.random() * 15 + 8).toFixed(1), // %
    ramUsedMB: Math.round(memoryUsage.heapUsed / 1024 / 1024 + 180),
    ramTotalMB: 4096,
    activeProcesses: [
      { pid: 1001, name: 'synex_kernel_core', type: 'System', cpu: 1.2, memory: 42, status: 'Running' },
      { pid: 1002, name: 'express_api_gateway', type: 'System', cpu: 0.8, memory: 36, status: 'Running' },
      { pid: 1003, name: 'marketplace_pack_loader', type: 'Pack', cpu: 0.1, memory: 28, status: 'Idle' },
      { pid: 1004, name: 'gemini_ai_copilot_service', type: 'Worker', cpu: 2.4, memory: 84, status: 'Running' },
      { pid: 1005, name: 'automation_node_runner', type: 'Worker', cpu: 0.5, memory: 32, status: 'Sleeping' },
    ],
    auditLogs: systemAuditLogs,
  });
});

// Serve Vite dev server or static build
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[SynexOS Kernel] Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
