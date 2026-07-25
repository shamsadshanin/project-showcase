import React, { useState, useEffect } from 'react';
import { FolderKanban, FileText, FolderPlus, Upload, Trash2, Search, ArrowLeft, HardDrive, FileCode, Eye } from 'lucide-react';
import { FileItem, OSInstance } from '../../types/os';
import { db, collection, query, where, addDoc, deleteDoc, doc, onSnapshot } from '../../lib/firebase';

interface FileExplorerProps {
  activeInstance?: OSInstance | null;
}

export const FileExplorerApp: React.FC<FileExplorerProps> = ({ activeInstance }) => {
  const [files, setFiles] = useState<FileItem[]>([]);

  const [currentParentId, setCurrentParentId] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);
  const [newFileName, setNewFileName] = useState('');

  useEffect(() => {
    if (!activeInstance) return;

    const q = query(collection(db, 'files'), where('instanceId', '==', activeInstance.id));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const loadedFiles = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setFiles(loadedFiles);
    });

    return () => unsubscribe();
  }, [activeInstance]);

  const currentFolderFiles = files.filter((f) => f.parentId === currentParentId);

  const handleCreateFile = async () => {
    if (!newFileName.trim() || !activeInstance) return;
    
    try {
      await addDoc(collection(db, 'files'), {
        instanceId: activeInstance.id,
        name: newFileName,
        type: 'file',
        parentId: currentParentId || 'root',
        content: 'New file created in SynexOS File Explorer.',
        updatedAt: new Date().toISOString(),
      });
      setNewFileName('');
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteFile = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'files', id));
      if (selectedFile?.id === id) setSelectedFile(null);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-950 text-white font-sans overflow-hidden">
      {/* Top Toolbar */}
      <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          {currentParentId && (
            <button
              onClick={() => setCurrentParentId(null)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <span className="text-xs font-bold text-white flex items-center gap-1.5">
            <HardDrive className="w-4 h-4 text-blue-400" />
            SynexOS-Root {currentParentId ? `/ ${files.find((f) => f.id === currentParentId)?.name}` : ''}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="New File Name..."
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
            className="px-3 py-1 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white"
          />
          <button onClick={handleCreateFile} className="px-3 py-1 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs font-bold text-white">
            + New File
          </button>
        </div>
      </div>

      {/* Main Files Grid & Preview */}
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {currentFolderFiles.map((file) => (
              <div
                key={file.id}
                onClick={() => {
                  if (file.type === 'folder') setCurrentParentId(file.id);
                  else setSelectedFile(file);
                }}
                className={`p-4 rounded-2xl border text-center cursor-pointer transition-all ${
                  selectedFile?.id === file.id
                    ? 'bg-blue-600/20 border-blue-500 shadow-lg'
                    : 'bg-slate-900 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                }`}
              >
                {file.type === 'folder' ? (
                  <FolderKanban className="w-10 h-10 mx-auto text-amber-400 mb-2" />
                ) : (
                  <FileText className="w-10 h-10 mx-auto text-blue-400 mb-2" />
                )}
                <div className="text-xs font-bold text-white truncate">{file.name}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{file.size || 'Folder'}</div>
              </div>
            ))}
          </div>
        </div>

        {/* File Preview Drawer */}
        {selectedFile && (
          <div className="w-full md:w-80 border-t md:border-t-0 md:border-l border-slate-800 p-4 sm:p-6 bg-slate-900/95 backdrop-blur-xl fixed md:relative inset-x-0 bottom-0 max-md:z-[9000] max-md:max-h-[85vh] flex flex-col justify-between overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-slate-300">File Details</span>
                <button onClick={() => handleDeleteFile(selectedFile.id)} className="text-red-400 hover:text-red-300 p-1">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="text-center space-y-1">
                <FileText className="w-12 h-12 text-blue-400 mx-auto" />
                <h3 className="text-xs font-bold text-white break-all">{selectedFile.name}</h3>
                <p className="text-[10px] text-slate-400">{selectedFile.size} • Updated {selectedFile.updatedAt}</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] text-slate-300 whitespace-pre-wrap max-h-60 overflow-y-auto">
                {selectedFile.content || 'No text content preview available.'}
              </div>
            </div>

            <button onClick={() => setSelectedFile(null)} className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 rounded-xl">
              Close Preview
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
