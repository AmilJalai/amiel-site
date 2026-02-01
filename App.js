import React, { useState, useEffect } from 'react';
import { 
  Music, Mic2, MapPin, Mail, Instagram, 
  Languages, PlayCircle, Star, 
  Snowflake, ChevronRight, Send, 
  Globe, Award, Music4, Menu, X,
  Phone, Calendar, Clock, Users
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('main');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState({});

  // Ваші актуальні контакти
  const CONTACT_INFO = {
    telegram: "amielmilavi", 
    instagram: "amielmilavi"
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Закрыть мобильное меню при смене вкладки
  const switchTab = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrder = (packageName) => {
    const text = `Вітаю, Аміелю! Мене зацікавила програма "${packageName}". Чи вільна дата...`;
    window.open(`https://t.me/${CONTACT_INFO.telegram}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const toggleFaq = (index) => {
    setFaqOpen(prev => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#4A443F] font-serif selection:bg-[#E6D5C3] leading-relaxed">
      
      {/* SEO Meta Tags - добавьте в <head> вашего index.html */}
      {/* 
      <title>Amiel Milavi | Джазовий співак Кропивницький | Весілля, Корпоративи, Події</title>
      <meta name="description" content="Професійний джазовий співак з Кропивницького. Виконання на 7 мовах: італійська, французька, іспанська. Весілля, корпоративи, приватні події. Від 2000 грн." />
      <meta name="keywords" content="джазовий співак, Кропивницький, весілля, музикант на весілля, джаз, босанова, живий вокал" />
      <meta property="og:title" content="Amiel Milavi - Голос Південних Ночей" />
      <meta property="og:description" content="Створюю атмосферу елегантності. 72 хіти на 8 мовах. Букинг: @amielmilavi" />
      <meta property="og:image" content="https://i.ibb.co/4GsQ1tD/image.jpg" />
      <meta property="og:url" content="https://amielmilavi.vercel.app" />
      */}

      {/* --- НАВІГАЦІЯ --- */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#FDFCF8]/95 backdrop-blur-md py-4 border-b border-[#E6D5C3]' : 'bg-transparent py-8'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl tracking-[0.2em] font-light text-[#2D2824] uppercase group cursor-pointer">
            Amiel <span className="text-[#C5A073] italic">Milavi</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.3em] font-sans font-bold text-[#6B6158]">
            <button onClick={() => switchTab('main')} className={activeTab === 'main' ? 'text-[#C5A073]' : 'hover:text-[#C5A073] transition-colors'}>Про мене</button>
            <button onClick={() => switchTab('sets')} className={activeTab === 'sets' ? 'text-[#C5A073]' : 'hover:text-[#C5A073] transition-colors'}>Програми</button>
            <button onClick={() => switchTab('winter')} className={activeTab === 'winter' ? 'text-[#C5A073]' : 'hover:text-[#C5A073] transition-colors'}>Різдво</button>
            <button onClick={() => switchTab('faq')} className={activeTab === 'faq' ? 'text-[#C5A073]' : 'hover:text-[#C5A073] transition-colors'}>FAQ</button>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#C5A073]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Booking Button */}
          <button 
            onClick={() => handleOrder('Загальний запит')}
            className="hidden md:block px-6 py-2 border border-[#C5A073] text-[#C5A073] text-[10px] uppercase tracking-widest hover:bg-[#C5A073] hover:text-white transition-all font-sans font-bold"
          >
            Booking
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-[#E6D5C3] shadow-xl animate-in slide-in-from-top-4 duration-300">
            <div className="px-6 py-8 space-y-6">
              <button 
                onClick={() => switchTab('main')} 
                className={`block w-full text-left text-sm uppercase tracking-widest py-3 border-b border-[#E6D5C3] ${activeTab === 'main' ? 'text-[#C5A073] font-bold' : 'text-[#6B6158]'}`}
              >
                Про мене
              </button>
              <button 
                onClick={() => switchTab('sets')} 
                className={`block w-full text-left text-sm uppercase tracking-widest py-3 border-b border-[#E6D5C3] ${activeTab === 'sets' ? 'text-[#C5A073] font-bold' : 'text-[#6B6158]'}`}
              >
                Програми
              </button>
              <button 
                onClick={() => switchTab('winter')} 
                className={`block w-full text-left text-sm uppercase tracking-widest py-3 border-b border-[#E6D5C3] ${activeTab === 'winter' ? 'text-[#C5A073] font-bold' : 'text-[#6B6158]'}`}
              >
                Різдво
              </button>
              <button 
                onClick={() => switchTab('faq')} 
                className={`block w-full text-left text-sm uppercase tracking-widest py-3 border-b border-[#E6D5C3] ${activeTab === 'faq' ? 'text-[#C5A073] font-bold' : 'text-[#6B6158]'}`}
              >
                FAQ
              </button>
              <button 
                onClick={() => {
                  handleOrder('Загальний запит');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-4 bg-[#C5A073] text-white uppercase text-xs tracking-widest font-bold"
              >
                Замовити в Telegram
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FDFCF8]/50 to-[#FDFCF8]"></div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl">
          <div className="mb-8 inline-flex items-center gap-3 px-6 py-2 border border-[#C5A073]/40 rounded-full text-[#C5A073] text-[10px] tracking-[0.5em] uppercase bg-white/50 backdrop-blur-sm">
            <Star size={14} className="animate-pulse" /> Premium Voice & Style
          </div>
          <h1 className="text-5xl md:text-[110px] font-light tracking-tighter text-[#2D2824] mb-6 uppercase leading-none">
            Голос <br className="md:hidden" /> 
            <span className="text-[#C5A073] italic lowercase font-serif pr-4">елегантності</span>
          </h1>
          <p className="text-lg md:text-2xl text-[#6B6158] font-light italic mb-12 tracking-[0.2em] max-w-2xl mx-auto leading-relaxed">
            "Мистецтво створювати атмосферу, де кожна нота має значення."
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <button 
              onClick={() => switchTab('sets')}
              className="px-12 py-5 bg-[#C5A073] hover:bg-[#B38D5F] text-white font-bold transition-all duration-300 rounded-sm uppercase text-[10px] tracking-[0.4em] shadow-xl shadow-[#C5A073]/20"
            >
              Переглянути програми
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronRight size={24} className="text-[#C5A073] rotate-90" />
        </div>
      </header>

      {/* --- ПРО МЕНЕ --- */}
      <main className="max-w-6xl mx-auto px-6 py-12 md:py-20">
        
        {activeTab === 'main' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
              <div className="relative">
                <div className="absolute -inset-4 border border-[#E6D5C3] translate-x-4 translate-y-4 hidden md:block"></div>
                <div className="aspect-[3/4] bg-[#E6D5C3] border border-white shadow-2xl overflow-hidden group">
                  <img 
                    src="https://i.ibb.co/4GsQ1tD/image.jpg" 
                    alt="Amiel Milavi - джазовий співак" 
                    className="object-cover w-full h-full grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000"
                  />
                </div>
                
                {/* Stats */}
                <div className="mt-8 md:mt-12 grid grid-cols-2 gap-4 md:gap-6">
                  <div className="p-6 md:p-8 bg-white border border-[#E6D5C3] text-center shadow-sm hover:shadow-lg transition-shadow">
                    <div className="text-3xl text-[#C5A073] font-light mb-2">70+</div>
                    <div className="text-[10px] uppercase tracking-widest text-[#9A8F85] font-sans font-bold">Хітів</div>
                  </div>
                  <div className="p-6 md:p-8 bg-white border border-[#E6D5C3] text-center shadow-sm hover:shadow-lg transition-shadow">
                    <div className="text-3xl text-[#C5A073] font-light mb-2">7</div>
                    <div className="text-[10px] uppercase tracking-widest text-[#9A8F85] font-sans font-bold">Мов</div>
                  </div>
                </div>

                {/* Audio Player - ССЫЛКА НА INSTAGRAM REELS */}
                <div className="mt-8 p-6 md:p-8 bg-white border border-[#E6D5C3] shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <PlayCircle size={20} className="text-[#C5A073]" />
                    <h4 className="text-sm uppercase tracking-widest font-bold text-[#2D2824]">Послухайте мій голос</h4>
                  </div>
                  <p className="text-xs text-[#9A8F85] mb-6 italic">Фрагмент виступу в ресторані</p>
                  
                  <a 
                    href="https://www.instagram.com/reel/DT0IMnyimKc/?igsh=ZW5nbWt1aDUzaHFs" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block w-full py-4 bg-gradient-to-r from-[#C5A073] to-[#B38D5F] text-white text-center uppercase text-xs tracking-widest font-bold hover:from-[#B38D5F] hover:to-[#C5A073] transition-all flex items-center justify-center gap-3 group"
                  >
                    <Instagram size={18} className="group-hover:scale-110 transition-transform" />
                    Дивитись на Instagram
                    <PlayCircle size={18} className="group-hover:scale-110 transition-transform" />
                  </a>
                  
                  <p className="text-[10px] text-[#9A8F85] mt-4 text-center">
                    Більше відео на моєму{' '}
                    <a 
                      href={`https://instagram.com/${CONTACT_INFO.instagram}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#C5A073] hover:underline font-bold"
                    >
                      Instagram-профілі
                    </a>
                  </p>
                </div>
              </div>

              <div className="space-y-8 md:space-y-12">
                <div className="space-y-6">
                   <h2 className="text-3xl md:text-4xl font-light text-[#2D2824] uppercase tracking-tighter">Естетика Jazz Noir</h2>
                   <p className="text-lg md:text-xl text-[#6B6158] font-light leading-relaxed italic border-l-4 border-[#C5A073] pl-6 md:pl-8">
                      "Я не просто співаю — я створюю простір, у якому ваші гості відчувають себе героями вишуканого кіно."
                   </p>
                </div>

                <div className="space-y-8 md:space-y-10">
                  <div className="flex items-start gap-4 md:gap-6">
                    <div className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0 bg-[#C5A073]/10 rounded-full flex items-center justify-center text-[#C5A073]">
                      <Languages size={20} />
                    </div>
                    <div>
                      <h4 className="text-[#2D2824] uppercase tracking-widest mb-2 font-bold text-xs md:text-sm">Мультимовність</h4>
                      <p className="text-[#6B6158] text-sm font-sans leading-relaxed">Виконання пісень на 7 мовах: українська, італійська, французька, іспанська, англійська, португальська, грузинська.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 md:gap-6">
                    <div className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0 bg-[#C5A073]/10 rounded-full flex items-center justify-center text-[#C5A073]">
                      <Star size={20} />
                    </div>
                    <div>
                      <h4 className="text-[#2D2824] uppercase tracking-widest mb-2 font-bold text-xs md:text-sm">Унікальний формат</h4>
                      <p className="text-[#6B6158] text-sm font-sans leading-relaxed">Вишукане поєднання м'якості крунера та вокальної потужності тенора.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 md:gap-6">
                    <div className="w-10 h-10 md:w-12 md:h-12 flex-shrink-0 bg-[#C5A073]/10 rounded-full flex items-center justify-center text-[#C5A073]">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h4 className="text-[#2D2824] uppercase tracking-widest mb-2 font-bold text-xs md:text-sm">Географія</h4>
                      <p className="text-[#6B6158] text-sm font-sans leading-relaxed">Базуюся у Кропивницькому, працюю на заходах по всій Україні.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 md:pt-8">
                  <button 
                    onClick={() => switchTab('sets')}
                    className="flex items-center gap-4 text-[#C5A073] uppercase text-[10px] tracking-[0.5em] font-bold hover:gap-8 transition-all group"
                  >
                    Вибрати формат виступу 
                    <ChevronRight size={16} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- ПРОГРАМИ ТА ЦІНИ --- */}
        {activeTab === 'sets' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="text-center mb-12 md:mb-20">
              <h2 className="text-3xl md:text-4xl font-light text-[#2D2824] uppercase tracking-[0.4em] mb-4">Вартість та Формати</h2>
              <div className="w-24 h-1 bg-[#C5A073] mx-auto"></div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  id: "Lounge Welcome",
                  title: "Lounge Welcome",
                  price: "від 2 000 грн",
                  desc: "Ідеальний супровід для аперитиву, виставок чи зустрічі гостей. Створює легку та аристократичну атмосферу.",
                  tags: ["45-60 хвилин", "М'який джаз", "Фонова музика"],
                  icon: <Music size={32} />
                },
                {
                  id: "Signature Dinner",
                  title: "Signature Dinner",
                  price: "від 4 000 грн",
                  desc: "Повноцінний концертний блок. Емоційні балади, світові хіти та фірмовий італійський репертуар.",
                  tags: ["2 блоки по 45 хв", "Концертний звук", "Харизматичне шоу"],
                  icon: <Mic2 size={32} />,
                  featured: true
                },
                {
                  id: "Grand Gala",
                  title: "Grand Gala Event",
                  price: "від 8 000 грн",
                  desc: "Максимальне наповнення для великих подій: весілля, ювілеї чи корпоративи. Індивідуальний підхід до кожного заходу.",
                  tags: ["3-4 блоки", "Пісня на замовлення", "Повний супровід"],
                  icon: <Award size={32} />
                }
              ].map((item) => (
                <div 
                  key={item.id} 
                  className={`group relative bg-white border-2 ${item.featured ? 'border-[#C5A073]' : 'border-[#E6D5C3]'} p-8 md:p-12 hover:shadow-2xl transition-all duration-700 flex flex-col ${item.featured ? 'md:-translate-y-4' : ''}`}
                >
                  {item.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#C5A073] text-white px-6 py-1 text-[8px] uppercase tracking-widest font-bold">
                      Популярний
                    </div>
                  )}
                  
                  <div className="text-[#C5A073] mb-6 flex justify-center opacity-50">
                    {item.icon}
                  </div>

                  <div className="mb-8 md:mb-10 text-center">
                    <h3 className="text-lg md:text-xl text-[#2D2824] uppercase tracking-widest mb-4 font-bold">{item.title}</h3>
                    <div className="text-[#C5A073] font-sans font-bold tracking-tighter text-2xl md:text-3xl">{item.price}</div>
                  </div>
                  
                  <p className="text-[#6B6158] text-sm mb-8 md:mb-12 leading-relaxed italic text-center flex-grow">{item.desc}</p>
                  
                  <div className="flex flex-wrap justify-center gap-2 mb-8 md:mb-12">
                    {item.tags.map(t => (
                      <span key={t} className="text-[8px] bg-[#FDFCF8] border border-[#E6D5C3] px-3 py-1 uppercase text-[#9A8F85] font-bold">
                        {t}
                      </span>
                    ))}
                  </div>
                  
                  <button 
                    onClick={() => handleOrder(item.title)}
                    className={`w-full py-4 md:py-5 ${item.featured ? 'bg-[#C5A073] text-white' : 'bg-[#2D2824] text-white'} uppercase text-[10px] tracking-widest font-bold hover:bg-[#B38D5F] transition-all flex items-center justify-center gap-3 shadow-lg`}
                  >
                    Замовити в Telegram <Send size={12} />
                  </button>
                </div>
              ))}
            </div>

            {/* Additional Info */}
            <div className="mt-12 md:mt-20 grid md:grid-cols-3 gap-6 md:gap-8">
              <div className="bg-white border border-[#E6D5C3] p-6 md:p-8 text-center">
                <Clock size={32} className="mx-auto mb-4 text-[#C5A073]" />
                <h4 className="text-sm uppercase tracking-widest mb-2 font-bold">Гнучкий графік</h4>
                <p className="text-xs text-[#6B6158]">Підлаштовуюсь під ваш тайминг</p>
              </div>
              <div className="bg-white border border-[#E6D5C3] p-6 md:p-8 text-center">
                <Users size={32} className="mx-auto mb-4 text-[#C5A073]" />
                <h4 className="text-sm uppercase tracking-widest mb-2 font-bold">Будь-яка кількість</h4>
                <p className="text-xs text-[#6B6158]">Від камерних до великих залів</p>
              </div>
              <div className="bg-white border border-[#E6D5C3] p-6 md:p-8 text-center">
                <Music4 size={32} className="mx-auto mb-4 text-[#C5A073]" />
                <h4 className="text-sm uppercase tracking-widest mb-2 font-bold">Власна апаратура</h4>
                <p className="text-xs text-[#6B6158]">Професійний звук завжди зі мною</p>
              </div>
            </div>
          </div>
        )}

        {/* --- РІЗДВЯНИЙ БЛОК --- */}
        {activeTab === 'winter' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 max-w-4xl mx-auto">
             <div className="bg-white border border-[#C5A073]/20 p-10 md:p-16 relative overflow-hidden text-center shadow-xl">
                <Snowflake className="absolute -top-10 -right-10 text-[#C5A073]/5 opacity-20 pointer-events-none" size={200} />
                <Snowflake className="absolute -bottom-10 -left-10 text-[#C5A073]/5 opacity-20 pointer-events-none" size={200} />
                
                <h2 className="text-4xl md:text-5xl font-light text-[#2D2824] uppercase tracking-[0.3em] mb-6">Winter Magic</h2>
                <p className="text-[#C5A073] italic mb-12 font-medium uppercase tracking-widest text-sm">Різдвяна казка у стилі крунера</p>
                
                <div className="grid md:grid-cols-2 gap-10 md:gap-16 text-left mb-16">
                   <div className="space-y-6">
                      <h4 className="text-[#2D2824] uppercase text-xs font-bold tracking-widest border-b border-[#E6D5C3] pb-4">Holiday Setlist</h4>
                      {[
                        "Миколай крокує до нас", 
                        "Last Christmas (Jazz)", 
                        "Let it snow", 
                        "White Christmas", 
                        "Jingle Bell Rock",
                        "Carol of the Bells",
                        "Have Yourself a Merry Little Christmas"
                      ].map(song => (
                        <div key={song} className="flex items-center gap-4 text-[#6B6158] font-sans text-sm hover:text-[#C5A073] transition-colors">
                           <div className="w-1.5 h-1.5 bg-[#C5A073] rounded-full flex-shrink-0"></div> {song}
                        </div>
                      ))}
                   </div>
                   <div className="bg-[#FDFCF8] p-8 md:p-10 border border-[#E6D5C3] flex flex-col justify-center">
                      <Snowflake className="text-[#C5A073] mb-6 mx-auto" size={40} />
                      <p className="text-xs text-[#9A8F85] uppercase tracking-widest leading-loose mb-10 italic text-center">
                        Подаруйте гостям незабутню атмосферу класичного європейського Різдва. Спеціальна святкова програма для вашої події.
                      </p>
                      <div className="text-center mb-8">
                        <div className="text-2xl text-[#C5A073] font-bold mb-2">від 3 500 грн</div>
                        <div className="text-[10px] text-[#9A8F85] uppercase tracking-widest">60 хвилин казкової музики</div>
                      </div>
                      <button 
                        onClick={() => handleOrder('Winter Magic Program')}
                        className="w-full py-4 bg-[#C5A073] text-white uppercase text-[10px] tracking-widest font-bold hover:bg-[#B38D5F] transition-all flex items-center justify-center gap-3"
                      >
                        Забронювати в Telegram <Send size={12} />
                      </button>
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* --- FAQ СЕКЦІЯ --- */}
        {activeTab === 'faq' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 max-w-3xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-light text-[#2D2824] uppercase tracking-[0.4em] mb-4">Часті запитання</h2>
              <div className="w-24 h-1 bg-[#C5A073] mx-auto mb-6"></div>
              <p className="text-[#6B6158] italic">Все, що потрібно знати перед замовленням</p>
            </div>
            
            <div className="space-y-4">
              {[
                {
                  q: "Чи є у вас власна апаратура?",
                  a: "Так, я маю професійний мікрофон Shure SM86 та аудіоінтерфейс Audient iD14. Для великих заходів можу працювати зі звукорежисером venue або принести власну портативну систему."
                },
                {
                  q: "Чи можна замовити конкретну пісню?",
                  a: "Звичайно! У пакетах 'Signature Dinner' та 'Grand Gala' є можливість виконання 1-3 пісень на ваш вибір з мого репертуару (70+ хітів на 7 мовах). Якщо вашої улюбленої пісні немає в списку, можу підготувати її за домовленістю."
                },
                {
                  q: "Як відбувається оплата?",
                  a: "50% передоплата при бронюванні дати (для підтвердження), решта 50% — в день заходу перед виступом або після (на ваш вибір). Приймаю готівку та безготівковий розрахунок."
                },
                {
                  q: "Чи потрібен музичний супровід (мінусовки)?",
                  a: "Так, я працюю з професійними мінусовками високої якості. У деяких випадках можливе виконання акапела (без музики) для особливої інтимної атмосфери — обговорюємо індивідуально."
                },
                {
                  q: "Як далеко від Кропивницького ви виїжджаєте?",
                  a: "Працюю по всій Україні. Для заходів в Одесі, Києві, Дніпрі та інших містах вартість може включати транспортні витрати (обговорюється окремо). Для місцевих подій у Кропивницькому — транспорт безкоштовний."
                },
                {
                  q: "Скільки часу потрібно для підготовки до заходу?",
                  a: "Мінімум — за 1 тиждень до події. Для весіль та великих корпоративів рекомендую бронювати дату за 2-4 тижні, щоб я міг підготувати індивідуальну програму та врахувати всі ваші побажання."
                },
                {
                  q: "Чи можете ви працювати без мікрофона/підсилення?",
                  a: "Для невеликих приміщень (до 30 осіб) можливе акустичне виконання без підсилення. Для залів від 30+ осіб обов'язково потрібна звукова система."
                },
                {
                  q: "Що входить в 'пісню на замовлення' у пакеті Grand Gala?",
                  a: "Ви можете замовити будь-яку пісню з мого репертуару, або я підготую спеціально для вас нову композицію (якщо є час на вивчення). Це може бути особлива пісня для першого танцю, пісня-присвята імениннику чи корпоративний гімн."
                }
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="bg-white border border-[#E6D5C3] overflow-hidden transition-all hover:shadow-lg"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-6 md:p-8 text-left flex items-start justify-between gap-4 group"
                  >
                    <h4 className="font-bold text-sm md:text-base text-[#2D2824] group-hover:text-[#C5A073] transition-colors pr-4">
                      {item.q}
                    </h4>
                    <ChevronRight 
                      size={20} 
                      className={`flex-shrink-0 text-[#C5A073] transition-transform duration-300 ${faqOpen[index] ? 'rotate-90' : ''}`} 
                    />
                  </button>
                  {faqOpen[index] && (
                    <div className="px-6 md:px-8 pb-6 md:pb-8 animate-in slide-in-from-top-4 duration-300">
                      <p className="text-[#6B6158] text-sm leading-relaxed border-l-2 border-[#C5A073] pl-4">
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA після FAQ */}
            <div className="mt-12 md:mt-16 text-center p-8 md:p-12 bg-[#FDFCF8] border border-[#E6D5C3]">
              <h3 className="text-xl md:text-2xl font-light text-[#2D2824] mb-4">Не знайшли відповідь?</h3>
              <p className="text-[#6B6158] text-sm mb-8">Напишіть мені в Telegram, і я відповім протягом години</p>
              <button 
                onClick={() => handleOrder('Запитання')}
                className="inline-flex items-center gap-3 px-10 py-4 bg-[#C5A073] text-white uppercase text-[10px] tracking-widest font-bold hover:bg-[#B38D5F] transition-all"
              >
                Написати в Telegram <Send size={14} />
              </button>
            </div>
          </div>
        )}

      </main>

      {/* --- КОНТАКТИ --- */}
      <footer className="bg-[#2D2824] py-16 md:py-24 mt-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
           <h2 className="text-3xl md:text-4xl font-light text-white uppercase tracking-widest mb-12 md:mb-16">На зв'язку з Amiel</h2>
           <div className="grid md:grid-cols-2 gap-12 md:gap-16 mb-16 md:mb-24 text-[#E6D5C3]">
              <a 
                href={`https://instagram.com/${CONTACT_INFO.instagram}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group block hover:scale-105 transition-transform"
              >
                 <Instagram className="mx-auto mb-6 group-hover:text-white transition-colors" size={40} />
                 <p className="text-[10px] uppercase tracking-widest mb-2 opacity-60">Instagram</p>
                 <p className="text-lg font-sans font-bold">@{CONTACT_INFO.instagram}</p>
              </a>
              <a 
                href={`https://t.me/${CONTACT_INFO.telegram}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group block hover:scale-105 transition-transform"
              >
                 <Send className="mx-auto mb-6 group-hover:text-white transition-colors" size={40} />
                 <p className="text-[10px] uppercase tracking-widest mb-2 opacity-60">Telegram</p>
                 <p className="text-lg font-sans font-bold">@{CONTACT_INFO.telegram}</p>
              </a>
           </div>
           
           <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12 text-[#6B6158]">
              <div className="flex items-center gap-2 text-sm">
                <MapPin size={16} /> Кропивницький, Україна
              </div>
           </div>

           <div className="text-[9px] text-[#6B6158] tracking-[0.5em] md:tracking-[1em] uppercase border-t border-white/5 pt-12">
              © 2026 Amiel Milavi | Voice of Elegance | Made with ❤️
           </div>
        </div>
      </footer>

    </div>
  );
};

export default App;