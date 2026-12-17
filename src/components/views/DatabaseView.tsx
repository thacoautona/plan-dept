import React, { useState, useMemo, useEffect } from 'react';
import {
  Folder,
  FolderOpen,
  Download,
  ExternalLink,
  Search,
  Plus,
  FileSpreadsheet,
  FileText,
  Presentation,
  Image as ImageIcon,
  Link2,
  Trash2,
  X,
  Upload,
  Lock,
  Eye,
  ChevronRight,
  ChevronDown
} from 'lucide-react';
import {
  DATABASE_FOLDERS,
  SYSTEM_DATABASE_FILES,
  DatabaseFileItem,
  DatabaseSubFolder,
  DatabaseFolder,
  DbFileFormat
} from '../../data/databaseData';
import { AppIcon } from '../AppIcon';

interface DatabaseViewProps {
  isAdmin: boolean;
}

const STORAGE_KEY = 'thaco_na_database_files_v1';

const FORMAT_META: Record<DbFileFormat, { label: string; color: string; icon: React.ReactNode }> = {
  xlsx: {
    label: 'Excel',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800',
    icon: <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
  },
  pdf: {
    label: 'PDF',
    color: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800',
    icon: <FileText className="w-4 h-4 text-rose-600" />
  },
  docx: {
    label: 'Word',
    color: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800',
    icon: <FileText className="w-4 h-4 text-blue-600" />
  },
  pptx: {
    label: 'PowerPoint',
    color: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800',
    icon: <Presentation className="w-4 h-4 text-amber-600" />
  },
  image: {
    label: 'Ảnh / Bản vẽ',
    color: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800',
    icon: <ImageIcon className="w-4 h-4 text-purple-600" />
  },
  link: {
    label: 'Liên kết',
    color: 'bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700',
    icon: <Link2 className="w-4 h-4 text-gray-600" />
  }
};

type AnyFolder = DatabaseFolder | DatabaseSubFolder;

function findNodeAndPath(
  nodes: AnyFolder[],
  targetId: string,
  trail: AnyFolder[] = []
): AnyFolder[] | null {
  for (const node of nodes) {
    const nextTrail = [...trail, node];
    if (node.id === targetId) return nextTrail;
    if (node.subFolders) {
      const found = findNodeAndPath(node.subFolders, targetId, nextTrail);
      if (found) return found;
    }
  }
  return null;
}

function collectDescendantIds(node: AnyFolder): string[] {
  const ids = [node.id];
  if (node.subFolders) {
    for (const child of node.subFolders) {
      ids.push(...collectDescendantIds(child));
    }
  }
  return ids;
}

export const DatabaseView: React.FC<DatabaseViewProps> = ({ isAdmin }) => {
  const [selectedId, setSelectedId] = useState<string>('261121-quan-tri-q1-2027');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(['he-thong-bao-cao', 'vpdh-mien', 'vpdh-mien-2026', 'vpdh-mien-2026-t12'])
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [userFiles, setUserFiles] = useState<DatabaseFileItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [previewPdfFile, setPreviewPdfFile] = useState<DatabaseFileItem | null>(null);

  const files = useMemo(() => [...SYSTEM_DATABASE_FILES, ...userFiles], [userFiles]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [uploadMode, setUploadMode] = useState<'file' | 'link'>('file');
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newFormat, setNewFormat] = useState<DbFileFormat>('xlsx');
  const [newUrl, setNewUrl] = useState('');
  const [attachedFileName, setAttachedFileName] = useState('');
  const [attachedFileSize, setAttachedFileSize] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userFiles));
    } catch {
      // ignore storage quota errors
    }
  }, [userFiles]);

  const activePath = useMemo(() => {
    return findNodeAndPath(DATABASE_FOLDERS, selectedId) || [DATABASE_FOLDERS[0]];
  }, [selectedId]);

  const rootFolder = activePath[0];
  const currentNode = activePath[activePath.length - 1];

  const selectFolder = (node: AnyFolder) => {
    setSelectedId(node.id);
    if (node.subFolders && node.subFolders.length > 0) {
      setExpandedIds((prev) => {
        const next = new Set(prev);
        next.add(node.id);
        return next;
      });
    }
  };

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const getNodeFileCount = (node: AnyFolder): number => {
    const ids = new Set(collectDescendantIds(node));
    return files.filter((f) =>
      f.subFolderId ? ids.has(f.subFolderId) : ids.has(f.folderId)
    ).length;
  };

  const filteredFiles = useMemo(() => {
    const ids = new Set(collectDescendantIds(currentNode));
    return files.filter((item) => {
      const matchFolder = item.subFolderId
        ? ids.has(item.subFolderId)
        : ids.has(item.folderId);
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchFolder && matchSearch;
    });
  }, [files, currentNode, searchQuery]);

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAttachedFileName(file.name);
    const sizeKB = file.size / 1024;
    setAttachedFileSize(
      sizeKB > 1024 ? `${(sizeKB / 1024).toFixed(1)} MB` : `${Math.round(sizeKB)} KB`
    );
    if (!newName.trim()) {
      setNewName(file.name.replace(/\.[^/.]+$/, ''));
    }

    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (ext === 'xlsx' || ext === 'xls' || ext === 'csv') setNewFormat('xlsx');
    else if (ext === 'pdf') setNewFormat('pdf');
    else if (ext === 'doc' || ext === 'docx') setNewFormat('docx');
    else if (ext === 'ppt' || ext === 'pptx') setNewFormat('pptx');
    else if (['png', 'jpg', 'jpeg', 'svg', 'webp'].includes(ext)) setNewFormat('image');

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setNewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddFile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin || !newName.trim() || !newUrl.trim()) return;

    const item: DatabaseFileItem = {
      id: `db-${Date.now()}`,
      folderId: rootFolder.id,
      subFolderId: currentNode.id !== rootFolder.id ? currentNode.id : undefined,
      name: newName.trim(),
      description: newDesc.trim() || 'Tài liệu lưu trữ trên hệ thống Cơ sở dữ liệu.',
      format: newFormat,
      size: attachedFileSize || undefined,
      updatedAt: new Date().toLocaleDateString('vi-VN'),
      downloadUrl: newUrl.trim()
    };

    setUserFiles((prev) => [item, ...prev]);
    setNewName('');
    setNewDesc('');
    setNewUrl('');
    setAttachedFileName('');
    setAttachedFileSize('');
    setIsAddModalOpen(false);
  };

  const handleDeleteFile = (id: string) => {
    if (!isAdmin) return;
    setUserFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const renderTree = (nodes: AnyFolder[], depth = 0) => {
    return nodes.map((node) => {
      const hasChildren = Boolean(node.subFolders && node.subFolders.length > 0);
      const isExpanded = expandedIds.has(node.id);
      const isSelected = selectedId === node.id;
      const count = getNodeFileCount(node);

      return (
        <div key={node.id} className="space-y-0.5">
          <div
            onClick={() => selectFolder(node)}
            style={{ paddingLeft: `${depth * 12 + 8}px` }}
            className={`w-full flex items-center justify-between pr-2.5 py-1.5 rounded-xl text-xs cursor-pointer transition-all ${
              isSelected
                ? 'bg-[#004B87] text-white font-semibold'
                : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#282828]'
            }`}
          >
            <div className="flex items-center gap-1.5 min-w-0">
              {hasChildren ? (
                <button
                  type="button"
                  onClick={(e) => toggleExpand(node.id, e)}
                  className={`p-0.5 rounded hover:bg-black/10 dark:hover:bg-white/10 flex-shrink-0`}
                >
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5" />
                  )}
                </button>
              ) : (
                <span className="w-4 flex-shrink-0" />
              )}

              {isSelected || (hasChildren && isExpanded) ? (
                <FolderOpen
                  className={`w-3.5 h-3.5 flex-shrink-0 ${
                    isSelected ? 'text-amber-300' : 'text-[#004B87] dark:text-blue-400'
                  }`}
                />
              ) : (
                <Folder className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
              )}
              <span className="truncate">{node.name}</span>
            </div>

            {count > 0 && (
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full flex-shrink-0 ml-1 ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-500'
                }`}
              >
                {count}
              </span>
            )}
          </div>

          {hasChildren && isExpanded && node.subFolders && (
            <div className="space-y-0.5">{renderTree(node.subFolders, depth + 1)}</div>
          )}
        </div>
      );
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200 pb-10">
      {/* Page Header */}
      <div className="pt-6 pb-4 border-b border-[#E9E9E7] dark:border-[#2F2F2F] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50">
            <AppIcon name="binder_archive" className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
              Cơ sở dữ liệu
            </h1>
            <p className="text-xs text-[#787774] dark:text-[#9B9A97] mt-0.5">
              Kho lưu trữ tập trung hệ thống báo cáo (2026–2027), tài liệu hướng dẫn, hồ sơ pháp lý và layout vận hành.
            </p>
          </div>
        </div>

        {isAdmin ? (
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#004B87] hover:bg-[#003A69] text-white transition-colors shadow-2xs self-start md:self-auto"
          >
            <Plus className="w-4 h-4" />
            Tải lên tài liệu
          </button>
        ) : (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-medium bg-gray-100 dark:bg-[#262626] text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-700 self-start md:self-auto">
            <Lock className="w-3.5 h-3.5" />
            Chỉ Quản trị viên được phép tải lên
          </div>
        )}
      </div>

      {/* Main Split Layout: Folder Tree (Left) + File List (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Folder Tree */}
        <div className="lg:col-span-4 space-y-2 bg-white dark:bg-[#202020] p-3.5 rounded-2xl border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs max-h-[75vh] overflow-y-auto">
          <p className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-gray-400">
            Danh mục Thư mục
          </p>
          <div className="space-y-1">{renderTree(DATABASE_FOLDERS)}</div>
        </div>

        {/* Right File Explorer */}
        <div className="lg:col-span-8 space-y-4">
          {/* Active Folder Breadcrumb & Search */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1 text-xs text-[#004B87] dark:text-blue-400 font-semibold flex-wrap">
                  {activePath.map((node, idx) => (
                    <React.Fragment key={node.id}>
                      {idx > 0 && <span className="text-gray-400">/</span>}
                      <button
                        type="button"
                        onClick={() => selectFolder(node)}
                        className="hover:underline truncate"
                      >
                        {node.name}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                  {currentNode.description}
                </p>
              </div>

              <div className="relative min-w-[200px]">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm trong thư mục..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-[#F7F6F3] dark:bg-[#2A2A2A] border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-[#004B87] text-gray-800 dark:text-gray-100"
                />
              </div>
            </div>

            {/* Child Folder Quick Grid (if currentNode has subFolders) */}
            {currentNode.subFolders && currentNode.subFolders.length > 0 && (
              <div className="pt-2 border-t border-gray-100 dark:border-gray-800 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {currentNode.subFolders.map((sub) => {
                  const subCount = getNodeFileCount(sub);
                  return (
                    <button
                      key={sub.id}
                      onClick={() => selectFolder(sub)}
                      className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-[#F7F6F3] dark:bg-[#282828] hover:bg-blue-50 dark:hover:bg-blue-950/30 border border-gray-200/80 dark:border-gray-700 text-left transition-colors"
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <Folder className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                        <span className="text-[11px] font-semibold text-gray-700 dark:text-gray-200 truncate">
                          {sub.name}
                        </span>
                      </div>
                      {subCount > 0 && (
                        <span className="text-[10px] px-1.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-[#004B87] dark:text-blue-300 font-semibold">
                          {subCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* File List */}
          <div className="bg-white dark:bg-[#202020] rounded-2xl border border-[#E9E9E7] dark:border-[#2F2F2F] shadow-2xs overflow-hidden">
            {filteredFiles.length === 0 ? (
              <div className="py-12 px-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-[#2A2A2A] flex items-center justify-center mx-auto">
                  <FolderOpen className="w-6 h-6 text-gray-400" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Chưa có tệp dữ liệu trong thư mục này
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-md mx-auto">
                    {isAdmin
                      ? 'Bạn có thể bấm “Tải lên tài liệu” để đính kèm tệp hoặc gắn link Google Drive / OneDrive.'
                      : 'Hiện chưa có tệp nào được Quản trị viên tải lên trong thư mục này.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-[#E9E9E7] dark:divide-[#2F2F2F]">
                {filteredFiles.map((file) => {
                  const fmt = FORMAT_META[file.format] || FORMAT_META.link;
                  return (
                    <div
                      key={file.id}
                      className="p-4 hover:bg-gray-50/80 dark:hover:bg-[#262626] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-xl bg-gray-50 dark:bg-[#2A2A2A] border border-gray-200 dark:border-gray-700 flex-shrink-0">
                          {fmt.icon}
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white">
                              {file.name}
                            </h4>
                            <span className={`text-[10px] font-semibold px-1.5 py-0.2 rounded border ${fmt.color}`}>
                              {fmt.label}
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-500 dark:text-gray-400">
                            {file.description} • Cập nhật: <strong>{file.updatedAt}</strong>
                            {file.size ? ` • ${file.size}` : ''}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
                        {file.format === 'pdf' && (
                          <button
                            onClick={() => setPreviewPdfFile(file)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:hover:bg-rose-950/60 dark:text-rose-300 border border-rose-200 dark:border-rose-800 transition-colors"
                            title="Xem PDF trực tiếp trên trình duyệt"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Xem online
                          </button>
                        )}
                        <a
                          href={file.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          download={file.name}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#004B87] hover:bg-[#003A69] text-white transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Tải xuống
                        </a>
                        {isAdmin && !file.isSystemFile && (
                          <button
                            onClick={() => handleDeleteFile(file.id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                            title="Xóa khỏi danh sách"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add File Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white dark:bg-[#202020] rounded-2xl border border-gray-200 dark:border-[#333] shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#111827] dark:text-white truncate">
                Thêm tài liệu vào: {currentNode.name}
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddFile} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F7F6F3] dark:bg-[#2A2A2A] border border-gray-200 dark:border-gray-700">
                <button
                  type="button"
                  onClick={() => setUploadMode('file')}
                  className={`py-1.5 rounded-lg font-semibold transition-all ${
                    uploadMode === 'file'
                      ? 'bg-white dark:bg-[#191919] text-[#004B87] dark:text-blue-400 shadow-2xs'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  Đính kèm tệp từ máy
                </button>
                <button
                  type="button"
                  onClick={() => setUploadMode('link')}
                  className={`py-1.5 rounded-lg font-semibold transition-all ${
                    uploadMode === 'link'
                      ? 'bg-white dark:bg-[#191919] text-[#004B87] dark:text-blue-400 shadow-2xs'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  Dán link Drive / URL
                </button>
              </div>

              {uploadMode === 'file' ? (
                <div>
                  <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Chọn tệp đính kèm *
                  </label>
                  <label className="flex flex-col items-center justify-center w-full py-4 px-3 border-2 border-dashed border-blue-300 dark:border-blue-800 rounded-xl bg-blue-50/40 dark:bg-blue-950/20 hover:bg-blue-50 dark:hover:bg-blue-950/30 cursor-pointer transition-colors text-center">
                    <Upload className="w-5 h-5 text-[#004B87] dark:text-blue-400 mb-1" />
                    <span className="font-semibold text-[#004B87] dark:text-blue-300">
                      {attachedFileName ? `${attachedFileName} (${attachedFileSize})` : 'Nhấp để chọn tệp từ máy tính'}
                    </span>
                    <span className="text-[10px] text-gray-500 mt-0.5">
                      Hỗ trợ Excel, PDF, Word, PowerPoint, Ảnh...
                    </span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={handleFileAttach}
                    />
                  </label>
                </div>
              ) : (
                <div>
                  <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Đường dẫn tải xuống (Google Drive / OneDrive / URL) *
                  </label>
                  <input
                    type="url"
                    required
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    placeholder="https://drive.google.com/..."
                    className="w-full px-3 py-2 rounded-lg bg-[#F7F6F3] dark:bg-[#2A2A2A] border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white focus:outline-none focus:border-[#004B87]"
                  />
                </div>
              )}

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Tên tài liệu / Báo cáo *
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="VD: Mẫu báo cáo doanh số tuần..."
                  className="w-full px-3 py-2 rounded-lg bg-[#F7F6F3] dark:bg-[#2A2A2A] border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white focus:outline-none focus:border-[#004B87]"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Định dạng tệp
                </label>
                <select
                  value={newFormat}
                  onChange={(e) => setNewFormat(e.target.value as DbFileFormat)}
                  className="w-full px-3 py-2 rounded-lg bg-[#F7F6F3] dark:bg-[#2A2A2A] border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white focus:outline-none"
                >
                  <option value="xlsx">Excel (.xlsx)</option>
                  <option value="pdf">PDF (.pdf)</option>
                  <option value="docx">Word (.docx)</option>
                  <option value="pptx">PowerPoint (.pptx)</option>
                  <option value="image">Ảnh / Layout (.png/.jpg/.svg)</option>
                  <option value="link">Liên kết Drive / OneDrive</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Mô tả ngắn
                </label>
                <input
                  type="text"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Mô tả mục đích sử dụng..."
                  className="w-full px-3 py-2 rounded-lg bg-[#F7F6F3] dark:bg-[#2A2A2A] border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white focus:outline-none focus:border-[#004B87]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-3.5 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#004B87] hover:bg-[#003A69] text-white font-semibold"
                >
                  Lưu tài liệu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PDF Online Viewer Modal */}
      {previewPdfFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-5xl h-[88vh] bg-white dark:bg-[#202020] rounded-2xl border border-gray-200 dark:border-[#333] shadow-2xl flex flex-col overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-200 dark:border-[#333] flex items-center justify-between gap-3 bg-[#F7F6F3] dark:bg-[#1A1A1A]">
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[#111827] dark:text-white truncate">
                  {previewPdfFile.name}
                </h3>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">
                  {previewPdfFile.description} • Cập nhật: {previewPdfFile.updatedAt} {previewPdfFile.size ? `• ${previewPdfFile.size}` : ''}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href={previewPdfFile.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#2A2A2A] border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Mở tab mới
                </a>
                <a
                  href={previewPdfFile.downloadUrl}
                  download={previewPdfFile.name}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#004B87] hover:bg-[#003A69] text-white"
                >
                  <Download className="w-3.5 h-3.5" /> Tải xuống
                </a>
                <button
                  onClick={() => setPreviewPdfFile(null)}
                  className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-gray-100 dark:bg-[#141414]">
              <iframe
                src={previewPdfFile.downloadUrl}
                title={previewPdfFile.name}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
