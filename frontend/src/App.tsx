// frontend/src/App.tsx
import { useState, useEffect } from 'react';

function App() {
  const [filePath, setFilePath] = useState<string | null>(null);
  const [status, setStatus] = useState('');

  const handleSelectFile = async () => {
    try {
      const path = await window.electronAPI.importFile();
      if (path) {
        setFilePath(path);
        setStatus(`已选择文件：${path}`);
      } else {
        setStatus('未选择文件');
      }
    } catch (err) {
      console.error(err);
      setStatus('文件选择失败');
    }
  };

  // 后续：将 filePath 发送给 Python 后端（通过主进程读取内容）
  // 暂不实现文件读取，避免前端直接操作文件系统

  return (
    <div style={{ padding: 20 }}>
      <h1>AI 标注工具 - 阶段一</h1>
      <button onClick={handleSelectFile}>选择 .txt 文件</button>
      <p>{status}</p>
      {filePath && <p>文件路径: {filePath}</p>}
    </div>
  );
}

export default App;