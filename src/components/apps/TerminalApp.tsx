import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft } from 'lucide-react';
import { IndustryPack, OSInstance, FileItem } from '../../types/os';
import { db, collection, query, where, getDocs, addDoc, deleteDoc, doc, onSnapshot, updateDoc, setDoc } from '../../lib/firebase';

interface TerminalAppProps {
  packs: IndustryPack[];
  activeInstance?: OSInstance | null;
}

export const TerminalApp: React.FC<TerminalAppProps> = ({ packs, activeInstance }) => {
  const [history, setHistory] = useState<Array<{ text: string; type?: 'input' | 'output' | 'error' }>>([
    { text: 'SynexOS Terminal Shell v10.4 [x86_64-pc-linux-gnu]', type: 'output' },
    { text: 'Type "help" for available CLI commands.', type: 'output' },
  ]);
  const [command, setCommand] = useState('');
  const [vfs, setVfs] = useState<FileItem[]>([]);
  const [currentPath, setCurrentPath] = useState<string>('/');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeInstance) return;

    // Load files for this instance
    const q = query(collection(db, 'files'), where('instanceId', '==', activeInstance.id));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const files = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setVfs(files);
    });

    return () => unsubscribe();
  }, [activeInstance]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const addFile = async (name: string, type: 'file' | 'folder', content: string = '') => {
    if (!activeInstance) return;
    
    const newFile: Omit<FileItem, 'id'> & { instanceId: string } = {
      instanceId: activeInstance.id,
      name,
      type,
      parentId: currentPath === '/' ? 'root' : currentPath,
      content,
      updatedAt: new Date().toISOString(),
    };

    try {
      await addDoc(collection(db, 'files'), newFile);
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  const handleCommandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;

    const cmd = command.trim();
    const newHistory = [...history, { text: `synex@os:~$ ${cmd}`, type: 'input' as const }];

    const args = cmd.split(' ');
    const mainCmd = args[0].toLowerCase();

    const output = (text: string, type: 'output' | 'error' = 'output') => {
      newHistory.push({ text, type });
      setHistory([...newHistory]);
    };

    if (mainCmd === 'help') {
      output(`Available Commands:
  ls                - List files in current directory
  touch <file>      - Create an empty file
  mkdir <dir>       - Create a new directory
  cat <file>        - Display file contents
  rm <file>         - Remove a file
  help              - Display CLI command reference
  pack list         - List all installed & available Industry Packs
  sysinfo           - Display kernel uptime & memory stats
  clear             - Clear terminal screen
  echo <text>       - Print text output
  whoami            - Print current RBAC logged in user
  npx create-synex-pack <name> - Bootstrap a new Industry Pack`);
    } else if (mainCmd === 'ls') {
      const currentParent = currentPath === '/' ? 'root' : currentPath;
      const files = vfs.filter(f => f.parentId === currentParent);
      if (files.length === 0) {
        output('(directory is empty)');
      } else {
        const list = files.map(f => `${f.type === 'folder' ? 'DIR ' : 'FILE'} ${f.name}`).join('\n');
        output(list);
      }
    } else if (mainCmd === 'touch') {
      if (!args[1]) {
        output('Usage: touch <filename>', 'error');
      } else {
        await addFile(args[1], 'file');
        output(`Created file: ${args[1]}`);
      }
    } else if (mainCmd === 'mkdir') {
      if (!args[1]) {
        output('Usage: mkdir <dirname>', 'error');
      } else {
        await addFile(args[1], 'folder');
        output(`Created directory: ${args[1]}`);
      }
    } else if (mainCmd === 'cat') {
      if (!args[1]) {
        output('Usage: cat <filename>', 'error');
      } else {
        const file = vfs.find(f => f.name === args[1] && f.type === 'file');
        if (file) {
          output(file.content || '(empty file)');
        } else {
          output(`File not found: ${args[1]}`, 'error');
        }
      }
    } else if (mainCmd === 'rm') {
      if (!args[1]) {
        output('Usage: rm <filename>', 'error');
      } else {
        const file = vfs.find(f => f.name === args[1]);
        if (file) {
          try {
            await deleteDoc(doc(db, 'files', file.id));
            output(`Deleted: ${args[1]}`);
          } catch (e) {
            output(`Error deleting file: ${args[1]}`, 'error');
          }
        } else {
          output(`File not found: ${args[1]}`, 'error');
        }
      }
    } else if (mainCmd === 'npx' && args[1] === 'create-synex-pack') {
      const packName = args[2];
      if (!packName) {
        output('Usage: npx create-synex-pack <pack-name>', 'error');
      } else {
        output(`Bootstrapping SynexOS Industry Pack: ${packName}...`);
        output('  - Generating manifest.json...');
        output('  - Setting up industry tables...');
        output('  - Installing base SDK dependencies...');
        
        await addFile(`${packName}`, 'folder');
        
        setTimeout(async () => {
           await addFile('manifest.json', 'file', JSON.stringify({
             id: packName,
             name: packName.replace(/-/g, ' ').toUpperCase(),
             version: '1.0.0',
             apps: []
           }, null, 2));
           output(`Successfully bootstrapped ${packName}!`);
           output(`New files created: ${packName}/, manifest.json`);
           output(`You can now find your pack in the File Explorer.`);
        }, 1500);
      }
    } else if (mainCmd === 'pack' && args[1] === 'list') {
      const packText = packs.map((p) => `  [${p.installed ? 'INSTALLED' : 'AVAILABLE'}] ${p.id} - ${p.name} (${p.category})`).join('\n');
      output(`Mounted Industry Packs:\n${packText}`);
    } else if (mainCmd === 'sysinfo') {
      output(`SynexOS Microkernel 10.4
Uptime: 14,280 seconds
Memory: 4096 MB DDR5 (182 MB used)
Security: Enterprise RBAC Enabled
Active Nodes: 12 Cluster Workers`);
    } else if (mainCmd === 'whoami') {
      output('Alexander Pierce (SuperAdmin • Chief Architecture)');
    } else if (mainCmd === 'clear') {
      setHistory([]);
      setCommand('');
      return;
    } else if (mainCmd === 'echo') {
      output(args.slice(1).join(' '));
    } else {
      output(`Command not recognized: '${cmd}'. Type 'help' for commands.`, 'error');
    }

    setCommand('');
  };

  return (
    <div className="h-full flex flex-col bg-slate-950 text-emerald-400 font-mono text-xs p-4 select-text overflow-hidden">
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 mb-3 text-slate-400">
        <TerminalIcon className="w-4 h-4 text-emerald-400" />
        <span>synex@os-kernel-v10.4:~</span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
        {history.map((h, idx) => (
          <div
            key={idx}
            className={`whitespace-pre-wrap ${
              h.type === 'input'
                ? 'text-white font-bold'
                : h.type === 'error'
                ? 'text-red-400'
                : 'text-emerald-400/90'
            }`}
          >
            {h.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleCommandSubmit} className="mt-3 flex items-center gap-2 border-t border-slate-800 pt-3">
        <span className="text-emerald-500 font-bold">synex@os:~$</span>
        <input
          type="text"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          className="flex-1 bg-transparent text-white font-mono text-xs focus:outline-none"
          autoFocus
        />
      </form>
    </div>
  );
};
