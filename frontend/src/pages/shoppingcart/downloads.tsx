import { useState } from 'react';
import { IDownload } from '../../lib/downloadCartSlice';

interface IDownloadProps {
  test: string;
  result: IDownload[];
}


export function Downloads({ result }: IDownloadProps) {
  const [downloaded, setDownloaded] = useState<number[]>([]);
  return (
    <div className="linktopdf">
      {result.map((item, index) => (
        <div key={index}>
          <img
            src={item.image}
            alt={item.name}
            className="pdf-image"
            loading='lazy'
            style={{ width: '100%', height: 'auto', maxHeight: '180px', objectFit: 'cover' }}
          />
          <p>{item.name}</p>
            {downloaded.includes(index) 
              ? (
              <p style={{ fontSize: '12px', color: 'var(--muted)' }}>✓ Downloaded</p>)
              : (
              <button onClick={() => setDownloaded((prev) => [...prev, index])}>
                <a href={item.downloadLink} download target="_blank" rel="noreferrer">
                  ↓ Download
                </a>
              </button>
            )}
        </div>
      ))}
    </div>
  );
}
