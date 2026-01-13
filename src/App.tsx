import { useState } from 'react';
import QRCodeGenerator from './components/QRCodeGenerator';
import { QrCode } from 'lucide-react';
import './index.css';

function App() {
  const [url, setUrl] = useState<string>('');

  return (
    <div className="app-container">
      <header style={{ marginBottom: '3rem' }}>
        <div 
          style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            padding: '1rem',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            marginBottom: '1.5rem',
            boxShadow: '0 0 20px rgba(99, 102, 241, 0.2)'
          }}
        >
          <QrCode size={48} color="#6366f1" />
        </div>
        <h1>QR 코드 생성기</h1>
        <p className="subtitle">
          URL을 입력하면 즉시 다운로드 가능한 QR 코드로 변환해 드립니다.
          <br />
          빠르고 간편하게 무료로 이용하세요.
        </p>
      </header>

      <main>
        <QRCodeGenerator url={url} setUrl={setUrl} />
      </main>

      <footer style={{ marginTop: '4rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
        <p>© {new Date().getFullYear()} QR Generator. React & Vite로 제작되었습니다.</p>
      </footer>
    </div>
  );
}

export default App;
