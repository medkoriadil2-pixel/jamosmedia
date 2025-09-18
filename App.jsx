import React, { useState, useEffect, useRef } from "react";

export default function App() {
  const [showSecret, setShowSecret] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  const encodedSecret = "U2ljaCBJc3RheXMgSmFtYWw6IEplbWFsIFZpc2lvbm5haXJlIGR1IFNpbGVuY2U=";
  function decodeSecret(){ try{ return atob(encodedSecret); }catch(e){ return '—'; } }

  useEffect(() => {
    const konami = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
    let pos = 0;
    function onKey(e){
      if(e.key === konami[pos]){ pos++; if(pos === konami.length){ setShowSecret(s => !s); pos = 0; } }
      else pos = 0;
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  },[]);

  useEffect(()=>{
    if(logoClicks >= 7){ setShowSecret(s => !s); setLogoClicks(0); }
  },[logoClicks]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-neutral-900 to-gray-800 text-white p-6" style={{fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial'}}>
      <header className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4 cursor-pointer" onClick={()=>setLogoClicks(c=>c+1)}>
          <div className="w-12 h-12 rounded-lg bg-gradient-to-tr from-yellow-400 to-orange-500 flex items-center justify-center shadow-2xl">
            <span className="font-bold text-black">J</span>
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">JamoSMedia</h1>
            <p className="text-sm text-gray-300">Visionnaire du Silence</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto mt-12">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold">نحن نبني العلامات الصوتية. نُطلق أصواتًا تبقى.</h2>
            <p className="mt-4 text-gray-300 leading-relaxed">JamoSMedia — توزيع، إدارة، وإنتاج. نخدم الفنانين الطموحين بروح عتيقة وذوق عصري.</p>
            <div className="mt-6 flex gap-4">
              <a href="#contact" className="inline-block bg-yellow-400 text-black px-5 py-3 rounded-lg font-semibold">تواصل معنا</a>
            </div>
            <div className="mt-8 text-xs text-gray-500">سرّنا الصغير: اضغط على الشعار 7 مرات أو أدخل كود الـ (كونامي) على لوحة المفاتيح.</div>
          </div>
          <div className="relative">
            <div className="w-full h-64 bg-gradient-to-tr from-gray-700 to-black rounded-xl flex items-center justify-center">
              <div className="text-center px-6">
                <div className="text-2xl font-bold">Live • Studio • Distribution</div>
                <p className="mt-2 text-gray-300">مشاريع 24/7, إدارة حقوق, واستراتيجيات مميزة</p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mt-12">
          <h3 className="text-2xl font-bold">من نحن</h3>
          <p className="mt-4 text-gray-300">تأسست JamoSMedia على يد Jamal Eddaqqaq. نؤمن بقوة السرد والموسيقى.</p>
        </section>

        <section id="contact" className="mt-12">
          <h3 className="text-2xl font-bold">تواصل معنا</h3>
          <p className="mt-4 text-gray-300">Email: contact@jamosmedia.com</p>
        </section>

        <footer className="mt-12 text-gray-500">© {new Date().getFullYear()} JamoSMedia</footer>

        {showSecret && (
          <div className="fixed inset-0 flex items-center justify-center">
            <div className="bg-black/90 p-8 rounded-2xl border border-yellow-400 max-w-xl mx-4">
              <h3 className="text-2xl font-bold">سرّ JamoS</h3>
              <p className="mt-4 text-gray-300">هذا المحتوى مخفي — موجه فقط لصاحبه.</p>
              <div className="mt-4 p-4 bg-neutral-900 rounded">
                <pre className="text-xs break-words">{decodeSecret()}</pre>
              </div>
              <div className="mt-6 flex justify-end">
                <button onClick={()=>setShowSecret(false)} className="px-4 py-2 rounded bg-yellow-400 text-black font-semibold">أغلق</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
