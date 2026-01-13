import React, { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, Link } from 'lucide-react';

interface QRCodeGeneratorProps {
  url: string;
  setUrl: (url: string) => void;
}

const QRCodeGenerator: React.FC<QRCodeGeneratorProps> = ({ url, setUrl }) => {
  const qrRef = useRef<HTMLDivElement>(null);

  const downloadQRCode = () => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (canvas) {
      const pngUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngUrl;
      downloadLink.download = `qrcode-${Date.now()}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  };

  return (
    <div className="glass-card">
      <div className="input-group">
        <label 
          htmlFor="url-input" 
          style={{ 
            display: 'block', 
            marginBottom: '0.5rem', 
            color: 'var(--text-muted)',
            fontSize: '0.875rem',
            fontWeight: 500
          }}
        >
          <Link size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem' }} />
          생성할 URL 입력
        </label>
        <input
          id="url-input"
          type="text"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          autoComplete="off"
        />
      </div>

      <div className="qr-container" ref={qrRef}>
        <QRCodeCanvas
          value={url || 'https://example.com'}
          size={250}
          level={'H'}
          includeMargin={true}
          bgColor={"#ffffff"}
          fgColor={"#000000"}
        />
      </div>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button className="btn" onClick={downloadQRCode} disabled={!url}>
          <Download size={20} />
          PNG 다운로드
        </button>
      </div>
      
      {!url && (
        <p style={{ marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          * URL을 입력하면 다운로드 버튼이 활성화됩니다
        </p>
      )}
    </div>
  );
};

export default QRCodeGenerator;
