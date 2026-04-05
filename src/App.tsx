import React, { useState, useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, ChevronDown, Send, Bot, User, Loader2 } from 'lucide-react';
import { SiHtml5, SiCss, SiFramer, SiWordpress, SiHostinger, SiShopify, SiFlutter, SiMake, SiFigma, SiYoutube } from 'react-icons/si';
import { FaBriefcase, FaCode } from 'react-icons/fa';

type Theme = { text: string; bg: string; border: string; button: string; };
type Link = { label: string; url: string; };
type Stage = { title: string; author: string; desc?: string; links: Link[]; icon?: React.ReactNode; };
type Skill = { id: string; title: string; icon: React.ReactNode; theme: Theme; desc: string; intro: string; stages: Stage[]; };
type Message = { role: 'user' | 'assistant'; content: string; };

const skillsData: Record<string, Skill> = {
  web: {
    id: 'web', title: 'تطوير وتصميم المواقع',
    icon: <FaCode className="w-10 h-10 mb-4 text-blue-400 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />,
    theme: { text: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', button: 'bg-blue-500/10 text-blue-400 group-hover:bg-blue-600 group-hover:text-white' },
    desc: 'ابنِ مواقع احترافية وانشرها للعالم',
    intro: 'تعلّم كيف تبني مواقع الويب من الصفر، بدءاً من الأساسيات وحتى استخدام أدوات التصميم بدون كود وأنظمة إدارة المحتوى مثل ووردبريس.',
    stages: [
      { title: 'المرحلة 1: أساسيات HTML & CSS', author: 'Elzero Web School', icon: <SiHtml5 className="w-5 h-5" />, links: [{ label: 'HTML من البداية', url: 'https://www.youtube.com/watch?v=UB1O30fR-EE' }, { label: 'CSS من البداية', url: 'https://www.youtube.com/watch?v=yfoY53QXEnI' }] },
      { title: 'المرحلة 2: تصميم بدون كود (Framer)', author: 'Rashed Alshokairy', icon: <SiFramer className="w-5 h-5" />, links: [{ label: 'فيديو Framer عملي', url: 'https://www.youtube.com/watch?v=2sQdW0q9tZ0' }] },
      { title: 'المرحلة 3: تحسين التصميم', author: 'Fekry Aiad', icon: <SiCss className="w-5 h-5" />, links: [{ label: 'تصميم موقع احترافي', url: 'https://www.youtube.com/watch?v=3JluqTojuME' }] },
      { title: 'المرحلة 4: WordPress', author: 'WordPress', icon: <SiWordpress className="w-5 h-5" />, links: [{ label: 'شرح WordPress كامل', url: 'https://www.youtube.com/watch?v=KibbYf9avko' }] },
      { title: 'المرحلة 5: الاستضافة والنشر', author: 'Hostinger', icon: <SiHostinger className="w-5 h-5" />, links: [{ label: 'ربط WordPress مع Hostinger', url: 'https://www.youtube.com/watch?v=8AZ8GqW5iak' }] }
    ]
  },
  store: {
    id: 'store', title: 'التجارة الإلكترونية',
    icon: <SiShopify className="w-10 h-10 mb-4 text-green-400 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />,
    theme: { text: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20', button: 'bg-green-500/10 text-green-400 group-hover:bg-green-600 group-hover:text-white' },
    desc: 'أنشئ متجرك واستقبل طلبات من العالم',
    intro: 'تعلّم كيف تبني متجرك الإلكتروني وتديره باحترافية باستخدام منصات مثل Shopify، وكيف توظف الذكاء الاصطناعي لزيادة مبيعاتك.',
    stages: [
      { title: 'المرحلة 1: Shopify', author: 'Yasser Seleem', icon: <SiShopify className="w-5 h-5" />, links: [{ label: 'إنشاء متجر', url: 'https://www.youtube.com/watch?v=Rz4kYh6PzjY' }] },
      { title: 'المرحلة 2: AI في التجارة', author: 'Ahmed Ramadan', links: [{ label: 'استخدام AI في المتاجر', url: 'https://www.youtube.com/watch?v=Yz6g6Wb6Q8k' }] }
    ]
  },
  app: {
    id: 'app', title: 'تطوير التطبيقات',
    icon: <SiFlutter className="w-10 h-10 mb-4 text-orange-400 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />,
    theme: { text: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20', button: 'bg-orange-500/10 text-orange-400 group-hover:bg-orange-600 group-hover:text-white' },
    desc: 'ابنِ تطبيقات iOS وAndroid',
    intro: 'تعلّم بناء تطبيقات الهواتف الذكية بخطوات عملية، باستخدام أدوات التطوير الحديثة والذكاء الاصطناعي لتسريع العمل.',
    stages: [
      { title: 'المرحلة 1: FlutterFlow', author: 'FlutterFlow Arabic', icon: <SiFlutter className="w-5 h-5" />, links: [{ label: 'بناء تطبيق', url: 'https://www.youtube.com/watch?v=K8d1l8lG0nY' }] },
      { title: 'المرحلة 2: AI Apps', author: 'Mahmoud AI', links: [{ label: 'تطبيق AI', url: 'https://www.youtube.com/watch?v=9kzL0sR8l3E' }] }
    ]
  },
  auto: {
    id: 'auto', title: 'الأتمتة',
    icon: <SiMake className="w-10 h-10 mb-4 text-cyan-400 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />,
    theme: { text: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', button: 'bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-600 group-hover:text-white' },
    desc: 'وفّر ساعات عمل يومية عبر ربط الأدوات',
    intro: 'تعلّم كيف تجعل المهام المتكررة تعمل تلقائياً باستخدام أدوات الأتمتة مثل Make، وكيف تدمج الذكاء الاصطناعي في سير عملك.',
    stages: [
      { title: 'المرحلة 1: Make', author: 'Sarah Ghanem', icon: <SiMake className="w-5 h-5" />, links: [{ label: 'شرح Make', url: 'https://www.youtube.com/watch?v=1h6vY6z5H9A' }] },
      { title: 'المرحلة 2: AI Automation', author: 'Mahmoud AI', links: [{ label: 'مشروع أتمتة', url: 'https://www.youtube.com/watch?v=Q7mXk9F2p8A' }] }
    ]
  },
  design: {
    id: 'design', title: 'تصميم UI/UX',
    icon: <SiFigma className="w-10 h-10 mb-4 text-purple-400 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />,
    theme: { text: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20', button: 'bg-purple-500/10 text-purple-400 group-hover:bg-purple-600 group-hover:text-white' },
    desc: 'صمّم واجهات وتجارب مستخدم احترافية',
    intro: 'تعلّم تصميم واجهات المستخدم وتجربة المستخدم من الصفر باستخدام Figma، وكيف تحول تصاميمك إلى مواقع حقيقية.',
    stages: [
      { title: 'المرحلة 1: Figma', author: 'Nour Homsi', icon: <SiFigma className="w-5 h-5" />, links: [{ label: 'تعلم Figma', url: 'https://www.youtube.com/watch?v=FTFaQWZBqQ8' }] },
      { title: 'المرحلة 2: UX عملي', author: 'Ward Almubasher', links: [{ label: 'UX Design', url: 'https://www.youtube.com/watch?v=Ovj4hFxko7c' }] },
      { title: 'المرحلة 3: تحويل التصميم لموقع', author: 'Rashed Alshokairy', icon: <SiFramer className="w-5 h-5" />, links: [{ label: 'Figma → Framer', url: 'https://www.youtube.com/watch?v=Jf0JcXl5F6s' }] }
    ]
  },
  client: {
    id: 'client', title: 'مهارة العمل مع العميل',
    icon: <FaBriefcase className="w-10 h-10 mb-4 text-yellow-400 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />,
    theme: { text: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', button: 'bg-yellow-500/10 text-yellow-400 group-hover:bg-yellow-600 group-hover:text-white' },
    desc: 'كيف تفهم العميل وتنفذ وتسلم المشروع',
    intro: 'المهارة الأهم للعمل الحر: تعلّم كيف تتواصل مع العميل، تفهم متطلباته، تصمم وتنفذ المشروع، وتسلمه باحترافية.',
    stages: [
      { title: 'المرحلة 1: فهم العميل', author: 'نصائح عملية', links: [{ label: 'كيف تفهم العميل', url: 'https://www.youtube.com/watch?v=7YtNEQRDMQE' }] },
      { title: 'المرحلة 2: تصميم المشروع', author: 'Figma', icon: <SiFigma className="w-5 h-5" />, links: [{ label: 'تصميم مشروع', url: 'https://www.youtube.com/watch?v=3q3FV65ZrUs' }] },
      { title: 'المرحلة 3: التنفيذ', author: 'تطبيق عملي', desc: 'استخدم ما تعلمته في WordPress أو Framer لتنفيذ المشروع.', links: [] },
      { title: 'المرحلة 4: النشر', author: 'Hostinger', icon: <SiHostinger className="w-5 h-5" />, links: [{ label: 'رفع الموقع', url: 'https://www.youtube.com/watch?v=6Uo4nT3VxJ0' }] },
      { title: 'المرحلة 5: التسليم', author: 'نصائح التسليم', links: [{ label: 'تسليم المشروع', url: 'https://www.youtube.com/watch?v=J3K4L5m6N7Q' }] }
    ]
  }
};

// ─── Claude AI Chat Component ───────────────────────────────────────────────
function AIChat({ skill, theme }: { skill: Skill; theme: Theme }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `أنت مساعد تعليمي متخصص في مجال "${skill.title}". ساعد المستخدم بالعربية بأسلوب واضح ومشجع. اقترح موارد تعليمية عملية عند الحاجة.`,
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await response.json();
      const reply = data.content?.map((b: any) => b.text || '').join('') || 'عذراً، حدث خطأ.';
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'حدث خطأ في الاتصال. حاول مجدداً.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 border border-slate-700 rounded-2xl overflow-hidden">
      <div className={`flex items-center gap-2 px-4 py-3 border-b border-slate-700 ${theme.bg}`}>
        <Bot className={`w-4 h-4 ${theme.text}`} />
        <span className={`text-sm font-bold ${theme.text}`}>اسأل Claude عن {skill.title}</span>
      </div>

      <div className="h-52 overflow-y-auto p-4 space-y-3 bg-slate-950/50">
        {messages.length === 0 && (
          <p className="text-slate-500 text-sm text-center mt-16">اسأل أي سؤال عن هذا المجال...</p>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-slate-700' : theme.bg}`}>
              {msg.role === 'user'
                ? <User className="w-3.5 h-3.5 text-slate-300" />
                : <Bot className={`w-3.5 h-3.5 ${theme.text}`} />}
            </div>
            <div className={`max-w-[80%] text-sm px-3 py-2 rounded-xl leading-relaxed ${msg.role === 'user' ? 'bg-slate-700 text-slate-200 rounded-tr-none' : 'bg-slate-800 text-slate-200 rounded-tl-none'}`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-2">
            <div className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center ${theme.bg}`}>
              <Bot className={`w-3.5 h-3.5 ${theme.text}`} />
            </div>
            <div className="bg-slate-800 text-slate-400 text-sm px-3 py-2 rounded-xl rounded-tl-none flex items-center gap-1.5">
              <Loader2 className="w-3.5 h-3.5 animate-spin" /> جاري التفكير...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-2 p-3 border-t border-slate-700 bg-slate-900/50">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="اكتب سؤالك هنا..."
          className="flex-1 bg-slate-800 text-slate-200 text-sm px-3 py-2 rounded-xl outline-none border border-slate-700 focus:border-slate-500 placeholder:text-slate-500 text-right"
          dir="rtl"
        />
        <button
          onClick={sendMessage}
          disabled={!input.trim() || loading}
          className={`p-2.5 rounded-xl transition-colors ${theme.bg} ${theme.text} hover:opacity-80 disabled:opacity-30`}
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────
export default function App() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => {
            e.target.classList.remove('opacity-0', 'translate-y-8');
            e.target.classList.add('opacity-100', 'translate-y-0');
          }, i * 80);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') setActiveModal(null); };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeModal ? 'hidden' : '';
  }, [activeModal]);

  const activeData = activeModal ? skillsData[activeModal] : null;

  return (
    <div className="min-h-screen bg-[#07090f] text-slate-200 selection:bg-blue-500/30">
      <div className="fixed inset-0 z-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(59,130,246,.03) 1px,transparent 1px), linear-gradient(90deg,rgba(59,130,246,.03) 1px,transparent 1px)', backgroundSize: '60px 60px' }}></div>
      <div className="fixed w-[300px] md:w-[700px] h-[300px] md:h-[700px] bg-blue-600 rounded-full blur-[100px] md:blur-[130px] opacity-10 -top-[100px] -right-[100px] pointer-events-none z-0"></div>
      <div className="fixed w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-purple-600 rounded-full blur-[100px] md:blur-[130px] opacity-10 bottom-0 -left-[100px] pointer-events-none z-0"></div>

      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 md:px-6 py-4 bg-[#07090f]/80 backdrop-blur-xl border-b border-slate-800/50">
        <span className="font-['IBM_Plex_Mono'] text-xl font-bold text-cyan-400 tracking-widest">JAL<span className="text-blue-500">SA</span></span>
        <a href="#" className="bg-blue-600 hover:bg-blue-500 text-white px-4 md:px-5 py-2 rounded-lg font-bold text-sm transition-all hover:-translate-y-0.5">انضم مجاناً &rarr;</a>
      </nav>

      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 md:px-6 pt-32 pb-20 text-center">
        <div className="reveal opacity-0 translate-y-8 transition-all duration-700 inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 text-xs md:text-sm text-cyan-400 mb-8">
          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></span>
          للمبتدئين — بدون خبرة سابقة
        </div>
        <h1 className="reveal opacity-0 translate-y-8 transition-all duration-700 delay-100 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6">
          ابدأ من الصفر<br/>
          <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent">واحترف المهارات الرقمية</span>
        </h1>
        <p className="reveal opacity-0 translate-y-8 transition-all duration-700 delay-200 text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-16">
          اختر مجالك — وستجد كل شيء تحتاجه مرتّباً في خطوات واضحة ومصادر عربية 100%
        </p>

        <div className="reveal opacity-0 translate-y-8 transition-all duration-700 delay-300 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-5xl mx-auto">
          {Object.values(skillsData).map((skill) => (
            <div key={skill.id} onClick={() => setActiveModal(skill.id)} className="group relative flex flex-col items-center text-center p-6 md:p-8 rounded-3xl border border-slate-800/50 bg-slate-900/40 hover:bg-slate-800/60 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:border-slate-700 hover:shadow-2xl hover:shadow-blue-500/5">
              {skill.icon}
              <h3 className="text-lg font-bold mb-2">{skill.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">{skill.desc}</p>
              <span className={`mt-auto text-xs font-bold px-4 py-2 rounded-lg transition-colors border border-transparent ${skill.theme.button}`}>ابدأ هنا &larr;</span>
            </div>
          ))}
        </div>

        <div className="reveal opacity-0 translate-y-8 transition-all duration-700 delay-500 mt-16 flex flex-col items-center gap-2 text-slate-500 text-sm">
          <span className="opacity-70">اضغط على المهارة التي تريد تعلّمها</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </div>
      </section>

      <footer className="relative z-10 border-t border-slate-800/50 bg-[#0d1117] py-8 text-center px-4">
        <div className="font-['IBM_Plex_Mono'] text-xl font-bold text-cyan-400 mb-2 tracking-widest">JALSA</div>
        <p className="text-sm text-slate-500">منصة تعلّم المهارات الرقمية للمبتدئين — مصادر عربية</p>
      </footer>

      {/* Modal */}
      <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 transition-all duration-300 ${activeModal ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="absolute inset-0 bg-[#07090f]/90 backdrop-blur-sm" onClick={() => setActiveModal(null)}></div>

        <div className={`relative w-full max-w-3xl max-h-[95vh] sm:max-h-[90vh] bg-[#0d1117] border border-slate-800 rounded-3xl shadow-2xl flex flex-col transition-all duration-300 ${activeModal ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'}`}>
          {activeData && (
            <>
              <div className="flex items-start justify-between p-4 sm:p-8 border-b border-slate-800/50 shrink-0">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className={`p-2 sm:p-3 rounded-2xl ${activeData.theme.bg} ${activeData.theme.text}`}>
                    {React.cloneElement(activeData.icon as React.ReactElement<any>, { className: 'w-6 h-6 sm:w-8 sm:h-8 m-0' })}
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-2xl font-black mb-1">{activeData.title}</h2>
                    <p className="text-xs sm:text-sm text-slate-400">{activeData.desc}</p>
                  </div>
                </div>
                <button onClick={() => setActiveModal(null)} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors shrink-0">
                  <X className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>

              <div className="p-4 sm:p-8 overflow-y-auto">
                <div className={`flex gap-3 sm:gap-4 p-3 sm:p-5 rounded-2xl mb-8 border ${activeData.theme.bg} ${activeData.theme.border}`}>
                  <div className={`${activeData.theme.text} mt-0.5 shrink-0`}><CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" /></div>
                  <div>
                    <h3 className={`font-bold text-base sm:text-lg mb-1.5 ${activeData.theme.text}`}>عن هذا المجال</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{activeData.intro}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-xs sm:text-sm font-['IBM_Plex_Mono'] text-slate-500 tracking-widest uppercase flex items-center gap-4 mb-6">
                    مسار التعلّم خطوة بخطوة
                    <div className="flex-1 h-px bg-slate-800"></div>
                  </h3>

                  <div className="space-y-4">
                    {activeData.stages.map((stage, idx) => (
                      <div key={idx} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-3 sm:p-6 transition-colors hover:border-slate-700">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center font-bold text-sm shrink-0 ${activeData.theme.bg} ${activeData.theme.text}`}>{idx + 1}</div>
                            <h4 className="font-bold text-base sm:text-lg flex items-center gap-2">
                              {stage.icon && <span className={activeData.theme.text}>{stage.icon}</span>}
                              {stage.title}
                            </h4>
                          </div>
                          {stage.author && <span className="text-xs font-medium px-3 py-1 bg-slate-800 text-slate-300 rounded-full self-start sm:self-auto shrink-0">المصدر: {stage.author}</span>}
                        </div>
                        {stage.desc && <p className="text-sm text-slate-400 mb-4">{stage.desc}</p>}
                        {stage.links && stage.links.length > 0 && (
                          <div className="grid gap-2 sm:gap-3 sm:grid-cols-2">
                            {stage.links.map((link, lIdx) => (
                              <a key={lIdx} href={link.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-transparent hover:border-slate-700 transition-all group">
                                <SiYoutube className="w-5 h-5 text-red-500 shrink-0" />
                                <span className="text-sm font-medium text-slate-200 group-hover:text-white truncate">{link.label}</span>
                                <ExternalLink className="w-4 h-4 text-slate-500 mr-auto opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Claude AI Chat */}
                <AIChat skill={activeData} theme={activeData.theme} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
