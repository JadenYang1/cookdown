import { useEffect, useRef, useState } from 'react';
import {
  BarcodeFormat, BinaryBitmap, DecodeHintType, HTMLCanvasElementLuminanceSource, HybridBinarizer, MultiFormatReader,
} from '@zxing/library';

type Status = 'starting' | 'scanning' | 'denied' | 'error';

interface Props {
  onDetect: (code: string) => void;
  paused?: boolean;
}

const FORMATS = [BarcodeFormat.EAN_13, BarcodeFormat.EAN_8, BarcodeFormat.UPC_A, BarcodeFormat.UPC_E, BarcodeFormat.CODE_128];

/**
 * Live camera barcode scanner. Uses the native BarcodeDetector where it exists (Android Chrome)
 * and ZXing (pure JS, works offline) everywhere else, including iPhone Safari.
 */
export function Scanner({ onDetect, paused }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<Status>('starting');
  const [error, setError] = useState('');
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const onDetectRef = useRef(onDetect);
  onDetectRef.current = onDetect;

  useEffect(() => {
    let stream: MediaStream | null = null;
    let stopped = false;
    let timer = 0;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
    const hints = new Map();
    hints.set(DecodeHintType.POSSIBLE_FORMATS, FORMATS);
    hints.set(DecodeHintType.TRY_HARDER, true);
    const reader = new MultiFormatReader();
    reader.setHints(hints);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const Native = (window as any).BarcodeDetector;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let native: any = null;
    let frame = 0;

    async function start() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setStatus('error');
        setError(window.isSecureContext ? 'This browser has no camera access.' : 'Camera needs an https:// link.');
        return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } },
        });
      } catch (e) {
        const name = (e as Error).name;
        setStatus(name === 'NotAllowedError' ? 'denied' : 'error');
        setError((e as Error).message);
        return;
      }
      if (stopped) return stream.getTracks().forEach((t) => t.stop());
      const track = stream.getVideoTracks()[0];
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const caps: any = track.getCapabilities?.() ?? {};
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const adv: any = {};
        if (caps.focusMode?.includes('continuous')) adv.focusMode = 'continuous';
        if (Object.keys(adv).length) await track.applyConstraints({ advanced: [adv] });
      } catch { /* optional */ }
      if (Native) {
        try {
          const supported: string[] = await Native.getSupportedFormats();
          const want = ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128'].filter((f) => supported.includes(f));
          if (want.length) native = new Native({ formats: want });
        } catch { native = null; }
      }
      const v = videoRef.current!;
      v.srcObject = stream;
      v.setAttribute('playsinline', 'true');
      v.muted = true;
      try { await v.play(); } catch { /* autoplay will resume */ }
      setStatus('scanning');
      loop();
    }

    async function tick() {
      const v = videoRef.current;
      if (!v || pausedRef.current || v.readyState < 2 || !v.videoWidth) return;
      if (native) {
        try {
          const found = await native.detect(v);
          if (found?.[0]?.rawValue) return hit(found[0].rawValue);
        } catch { native = null; }
        return;
      }
      // Crop the middle band (where the guide box is) and alternate between two zoom levels.
      const vw = v.videoWidth, vh = v.videoHeight;
      frame++;
      const wide = frame % 2 === 0;
      const cw = wide ? vw * 0.9 : vw * 0.6;
      const ch = wide ? vh * 0.45 : vh * 0.3;
      const sx = (vw - cw) / 2, sy = (vh - ch) / 2;
      const scale = Math.min(1, 1000 / cw);
      canvas.width = Math.round(cw * scale);
      canvas.height = Math.round(ch * scale);
      ctx.drawImage(v, sx, sy, cw, ch, 0, 0, canvas.width, canvas.height);
      try {
        const bmp = new BinaryBitmap(new HybridBinarizer(new HTMLCanvasElementLuminanceSource(canvas)));
        const res = reader.decodeWithState(bmp);
        hit(res.getText());
      } catch { /* not found in this frame */ }
      finally { reader.reset(); }
    }

    function hit(code: string) {
      if (pausedRef.current) return;
      try { navigator.vibrate?.(60); } catch { /* iOS has none */ }
      onDetectRef.current(code);
    }

    async function loop() {
      if (stopped) return;
      await tick();
      timer = window.setTimeout(loop, 90);
    }

    start();
    return () => {
      stopped = true;
      clearTimeout(timer);
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  return (
    <div className="scanner">
      <video ref={videoRef} playsInline muted autoPlay />
      <div className="scan-guide">
        <span className="c tl" /><span className="c tr" /><span className="c bl" /><span className="c br" />
        {status === 'scanning' && !paused && <span className="laser" />}
      </div>
      {status === 'starting' && <div className="scan-msg">Starting camera…</div>}
      {status === 'denied' && (
        <div className="scan-msg">
          Camera access is off.<br />
          <small>iPhone: Settings › Safari › Camera › Allow, then reload. Or type the barcode below.</small>
        </div>
      )}
      {status === 'error' && <div className="scan-msg">Camera unavailable.<br /><small>{error}</small></div>}
    </div>
  );
}
