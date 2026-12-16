"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowRight, AudioLines, CheckCircle2, CloudUpload, FileAudio, Info, Mic, MicOff, PenLine } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { ClientInfoCard } from "@/components/client-info-card";

export default function NewSessionPage() {
  const params = useParams<{ id: string }>();
  const [file, setFile] = useState<File | null>(null);
  const [recording, setRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      recorder.current = mediaRecorder;
      chunks.current = [];
      mediaRecorder.ondataavailable = (event) => { if (event.data.size) chunks.current.push(event.data); };
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks.current, { type: "audio/webm" });
        setRecordedUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((track) => track.stop());
      };
      mediaRecorder.start();
      setRecording(true);
      setElapsed(0);
      timer.current = setInterval(() => setElapsed((value) => value + 1), 1000);
    } catch { alert("دسترسی به میکروفون امکان‌پذیر نیست. لطفاً مجوز مرورگر را بررسی کنید."); }
  };
  const stopRecording = () => {
    recorder.current?.stop();
    setRecording(false);
    if (timer.current) clearInterval(timer.current);
  };
  const formatTime = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  return <div className="app-shell"><AppSidebar active="مراجعان"/><main className="main-area">
    <header className="topbar"><div><strong>درمانگر</strong><div style={{ color: "#8191a1", fontSize: 12, marginTop: 4 }}>فضای کاری من</div></div><div style={{ display: "flex", alignItems: "center", gap: 12 }}><span style={{ fontWeight: 700 }}>دکتر سارا احمدی</span><div className="avatar">س</div></div></header>
    <section className="content"><div className="session-layout">
      <ClientInfoCard/>
      <div className="panel" style={{ padding: 24, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}><Link href="/clients" aria-label="بازگشت" style={{ color: "#388568" }}><ArrowRight/></Link><h1 style={{ margin: 0, fontSize: 25, fontWeight: 800 }}>ثبت جلسه جدید</h1></div>
        <section className="session-option" style={{ background: "#EAF4FF" }}>
          <div className="session-illustration"><div className="illustration-orb"><AudioLines size={42}/><Mic size={58}/><CloudUpload size={34}/></div></div>
          <div className="session-copy"><h2>آپلود فایل صوتی جلسه یا ضبط صدا</h2><p>می‌توانید فایل صوتی جلسه را بارگذاری کنید یا مکالمه خود و مراجعه‌کننده را برای تحلیل و تکمیل پرونده ضبط کنید.</p>
            <div className="session-actions">
              <label className="upload-action"><CloudUpload size={18}/><span>{file ? file.name : "آپلود فایل صوتی"}</span><input type="file" accept="audio/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} hidden/></label>
              <span style={{ color: "#8191a1", fontSize: 12 }}>یا</span>
              <button className="primary-btn record-action" type="button" onClick={recording ? stopRecording : startRecording}>{recording ? <MicOff size={18}/> : <Mic size={18}/>} {recording ? `توقف ضبط · ${formatTime(elapsed)}` : "شروع ضبط صدا"}</button>
            </div>
            {recordedUrl && <div className="selected-audio"><CheckCircle2 size={17}/> ضبط انجام شد <audio controls src={recordedUrl}/></div>}
          </div>
        </section>
        {file && <div className="selected-audio"><FileAudio size={18}/><span>{file.name}</span><span>{(file.size / 1024 / 1024).toFixed(1)} MB</span></div>}
        <section className="session-option manual-option">
          <div className="session-illustration"><div className="illustration-orb"><PenLine size={58}/><FileAudio size={34}/></div></div>
          <div className="session-copy"><h2>وارد کردن اطلاعات به صورت دستی</h2><p>یادداشت‌های جلسه را به صورت دستی ثبت کنید.</p><Link className="outline-action manual-link" href={`/clients/${params.id}/record`}><ArrowRight size={17}/> ورود به فرم پرونده</Link></div>
        </section>
        <div className="privacy-note"><Info size={20}/><div><strong>محرمانگی اطلاعات شما</strong><p>تمام اطلاعات شما محرمانه و امن است و صرفاً جهت ثبت، تحلیل و تکمیل پرونده استفاده می‌شود.</p></div></div>
        <button className="primary-btn" type="button" disabled={!file && !recordedUrl} style={{ marginTop: 18, opacity: !file && !recordedUrl ? .5 : 1, width: "100%" }} onClick={() => alert("فایل آماده ارسال است؛ اتصال به سرویس پردازش صوت در مرحله بعد انجام می‌شود.")}>ارسال برای تحلیل و تکمیل پرونده</button>
      </div>
    </div></section>
  </main></div>;
}
