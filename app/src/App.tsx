import { useEffect, useState } from 'react'
import './App.css'
import { 
  Printer, 
  Battery, 
  Bluetooth, 
  Zap, 
  Weight, 
  Type, 
  Phone, 
  Mail, 
  MapPin, 
  FileText, 
  CheckCircle2,
  ShoppingCart,
  Package,
  Star,
  Clock,
  Shield,
  Download,
  Menu,
  X,
  Sparkles,
  ExternalLink,
  Tag
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

// Blue accent color constants
const ACCENT_CLASS = 'text-blue-500'
const ACCENT_BG_CLASS = 'bg-blue-500'
const ACCENT_BG_HOVER_CLASS = 'hover:bg-blue-600'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Auto-slide for hero images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === 0 ? 1 : 0))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  const navItems = [
    { label: 'В начало', id: 'hero' },
    { label: 'Стоимость', id: 'pricing' },
    { label: 'Как работает', id: 'how-it-works' },
    { label: 'Для кого/чего', id: 'for-whom' },
    { label: 'Технические параметры', id: 'specs' },
    { label: 'Отзывы', id: 'reviews' },
  ]

  const features = [
    { icon: Battery, label: '1500 мАч', sublabel: 'До 96 часов в режиме ожидания' },
    { icon: Bluetooth, label: 'Bluetooth 4.0', sublabel: 'Надежное подключение' },
    { icon: Zap, label: '70 мм/с', sublabel: 'Оптимальная скорость печати' },
    { icon: Weight, label: '257 г', sublabel: 'Ультракомпактный вес' },
    { icon: Type, label: 'PC866', sublabel: 'Кириллица по умолчанию' },
  ]

  const printerImages = [
    '/images/printer-1.png',
    '/images/printer-2.png'
  ]

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0a0f1c]/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo - Increased size */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
              <img src="/images/logo-oplati.png" alt="Логотип Оплати ЕВ - официальный поставщик термопринтеров LS5810 в Беларуси" className="h-14 lg:h-18 w-auto" />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm text-gray-300 hover:text-white transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Phone numbers */}
            <div className="hidden lg:flex items-center gap-4">
              <a href="tel:+375173111074" className="text-sm text-gray-300 hover:text-white transition-colors">
                +375 17 311-10-74
              </a>
              <a href="tel:+375293586851" className="text-sm text-gray-300 hover:text-white transition-colors">
                +375 29 358-68-51
              </a>
              <Button 
                onClick={() => scrollToSection('pricing')}
                className={`${ACCENT_BG_CLASS} ${ACCENT_BG_HOVER_CLASS} text-white text-sm`}
              >
                Купить сейчас
              </Button>
            </div>

            {/* Mobile menu button */}
            <button 
              className="lg:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0a0f1c]/98 backdrop-blur-md border-t border-gray-800">
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left text-base text-gray-300 hover:text-white py-2"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-gray-800 space-y-2">
                <a href="tel:+375173111074" className="block text-sm text-gray-300">
                  +375 17 311-10-74
                </a>
                <a href="tel:+375293586851" className="block text-sm text-gray-300">
                  +375 29 358-68-51
                </a>
                <Button 
                  onClick={() => scrollToSection('pricing')}
                  className={`w-full ${ACCENT_BG_CLASS} ${ACCENT_BG_HOVER_CLASS} text-white mt-2`}
                >
                  Купить сейчас
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen pt-20 lg:pt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a] via-[#0a0f1c] to-[#0a0f1c]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left content */}
            <div className="space-y-6 lg:space-y-8 animate-fade-in">
              <Badge className="badge-transparent text-blue-400 px-3 py-1 text-sm border-blue-500/30">
                Новинка 2026
              </Badge>
              
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold mb-2">
                  Термопринтер <span className={ACCENT_CLASS}>LS5810</span>
                </h1>
                <p className="text-xl lg:text-2xl text-gray-300">Портативный чековый принтер</p>
              </div>

              <p className="text-base lg:text-lg text-gray-400 leading-relaxed">
                Компактный мобильный Bluetooth принтер для печати кассовых документов, чеков, билетов, квитанций. 
                Встроенный аккумулятор, ширина термоленты 57 (58) мм, нож для отрыва документа, USB C интерфейс для зарядки.
              </p>

              <p className="text-base text-gray-400">
                Печатайте комфортно в дороге, на торговой точке, в офисе, в месте оказания услуг (работ) и т.д.
              </p>

              <div className="flex flex-wrap gap-4">
                <Button 
                  onClick={() => scrollToSection('pricing')}
                  className={`${ACCENT_BG_CLASS} ${ACCENT_BG_HOVER_CLASS} text-white px-6 py-3 text-base`}
                >
                  Заказать
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => scrollToSection('how-it-works')}
                  className="border-gray-600 text-white hover:bg-gray-800 px-6 py-3 text-base"
                >
                  Узнать больше
                </Button>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-400">10+ отзывов</span>
                <Badge className="badge-transparent text-blue-400 text-xs border-blue-500/30">
                  ширина термоленты 57 мм
                </Badge>
              </div>
            </div>

            {/* Right content - Printer Image Slider */}
            <div className="relative animate-fade-in stagger-2">
              {/* Official badge - moved above image and made clickable */}
              <div className="flex justify-center mb-4">
                <button 
                  onClick={() => scrollToSection('warranty')}
                  className="bg-black/60 backdrop-blur-sm border border-blue-500/50 text-blue-400 px-4 py-2 text-sm whitespace-nowrap rounded-full hover:bg-blue-500/20 transition-colors cursor-pointer"
                >
                  Официально в РБ
                </button>
              </div>

              <div className="relative aspect-square max-w-lg mx-auto">
                <div className={`absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl blur-3xl`} />
                <img 
                  src={printerImages[currentSlide]} 
                  alt="Термопринтер LS5810 - портативный Bluetooth принтер для печати чеков" 
                  className="relative z-10 w-full h-full object-contain transition-opacity duration-500"
                />
                
                {/* Slide indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                  {printerImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        currentSlide === idx ? 'bg-blue-500 w-6' : 'bg-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Features grid */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6 mt-16 lg:mt-24">
            {features.map((feature, idx) => (
              <Card key={idx} className="bg-[#1e293b]/50 border-gray-800">
                <CardContent className="p-4 lg:p-6 text-center">
                  <feature.icon className={`w-6 h-6 lg:w-8 lg:h-8 ${ACCENT_CLASS} mx-auto mb-2`} />
                  <p className="text-base lg:text-lg font-semibold">{feature.label}</p>
                  <p className="text-xs lg:text-sm text-gray-400 mt-1">{feature.sublabel}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <PricingSection />

      {/* How It Works Section */}
      <HowItWorksSection />

      {/* For Whom Section */}
      <ForWhomSection />

      {/* Warranty Section */}
      <WarrantySection />

      {/* Compliance Section */}
      <ComplianceSection />

      {/* Reviews Section */}
      <ReviewsSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Specs Section */}
      <SpecsSection />

      {/* Footer */}
      <Footer />
    </div>
  )
}

// Pricing Section
function PricingSection() {
  return (
    <section id="pricing" className="py-16 lg:py-24 bg-[#0f172a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Стоимость</h2>
          <p className="text-lg text-gray-400">Выберите свой вариант</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {/* Printer only card */}
          <Card className="bg-gradient-card border-gray-800 relative overflow-hidden">
            <CardContent className="p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Printer className="w-5 h-5 text-blue-500" />
                </div>
                <h3 className="text-xl font-bold">Только принтер</h3>
              </div>
              
              <div className="space-y-4 text-gray-300 text-base">
                <p>Для мобильной и стационарной печати: печатайте чеки, карт-чеки, квитанции, отчеты, билеты и другие документы из любого приложения.</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>Подключайтесь к смартфону, планшету или ноутбуку по Bluetooth</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>Работайте от сети или до 3-х суток от встроенного аккумулятора</span>
                  </li>
                </ul>
                
                {/* Discount info */}
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 mt-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Tag className="w-4 h-4 text-blue-400" />
                    <span className="text-sm font-semibold text-blue-400">Гибкая система скидок</span>
                  </div>
                  <p className="text-sm text-gray-400 ml-6">
                    Чем больше единиц техники заказываете — тем выгоднее итоговая цена. Свяжитесь с нами для расчета индивидуальных условий.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-700">
                <p className="text-3xl font-bold text-blue-500">150 BYN</p>
                <p className="text-sm text-gray-500 mt-1">Цена за 1 единицу</p>
                <Button className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Купить принтер
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Bundle card */}
          <Card className="bg-gradient-card border-blue-500/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs px-3 py-1 rounded-bl-lg">
              Спецпредложение!
            </div>
            <CardContent className="p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-blue-500" />
                </div>
                <h3 className="text-xl font-bold">Комплект "Готовая касса"</h3>
              </div>
              
              <div className="space-y-4 text-gray-300 text-base">
                <p>Идеальное решение для работы с программной кассой LKassa (оператор ООО "ЛВО").</p>
                <p>Принтер LS5810 со скидкой 20% при наличии договора на использование программной кассы LKassa (1 касса = 1 принтер со скидкой).</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>Проверенная совместимость — не нужно ничего настраивать</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>Легальная печать фискальных документов в одной системе</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-700">
                <div className="flex items-center gap-3 mb-2">
                  <p className="text-xl text-gray-500 line-through">150 BYN</p>
                  <p className="text-3xl font-bold text-blue-500">120 BYN</p>
                </div>
                <p className="text-sm text-blue-400 mb-4">Экономия 30 BYN!</p>
                <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Купить комплект
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

// How It Works Section
function HowItWorksSection() {
  const steps = [
    {
      title: 'Без чернил и картриджей',
      description: 'Термопринтер LS5810 создает текст и изображения без чернил, тонера или красящей ленты. Всё, что нужно — это рулон специальной недорогой термобумаги.'
    },
    {
      title: 'Принцип работы',
      description: 'Термоголовка принтера точечно нагревает чувствительный слой бумаги. В этих местах появляются четкие темные участки, формируя текст, штрих-код или графику.'
    },
    {
      title: 'Назначение',
      description: 'Быстрый и качественный вывод на печать информации разного формата — кассовых документов, чеков, карт-чеков, квитанций, отчетов, билетов и т.п.'
    },
    {
      title: 'Преимущества технологии',
      description: 'Надежность, легкое использование. Нет расходников кроме бумаги. Проще конструкция.'
    }
  ]

  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-[#0a0f1c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Как работает термопринтер?</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <Card key={idx} className="bg-[#1e293b]/50 border-gray-800 h-full">
              <CardContent className="p-6">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-blue-500 font-bold">{idx + 1}</span>
                </div>
                <h3 className="text-lg font-semibold mb-3">{step.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

// For Whom Section
function ForWhomSection() {
  return (
    <section id="for-whom" className="py-16 lg:py-24 bg-[#0f172a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Для кого/чего предназначен принтер LS5810</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left column - Use cases */}
          <div className="space-y-6">
            <Card className="bg-[#1e293b]/50 border-gray-800">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Package className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Курьеры и службы доставки</h3>
                    <p className="text-sm text-gray-400">Печатайте чеки, карт-чеки, квитанции при отпуске заказа клиенту.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#1e293b]/50 border-gray-800">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <ShoppingCart className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Торговля стационарная и выездная</h3>
                    <p className="text-sm text-gray-400">Реализация товаров в стационарных магазинах и павильонах, на рынках, кофейни, фаст-фуд, выездная торговля и т.д.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#1e293b]/50 border-gray-800">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Оказание услуг (выполнение работ)</h3>
                    <p className="text-sm text-gray-400">Всегда под рукой для оформления оплаты, печати заказов и отчетов.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#1e293b]/50 border-gray-800">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Пассажирские перевозки автомобилями такси</h3>
                    <p className="text-sm text-gray-400">Печать кассовых документов, сменных и общих итогов работы такси, требуемых законодательно разнообразных отчетов в реальном времени.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right column - Compatible systems */}
          <div>
            <Card className="bg-[#1e293b]/50 border-gray-800 h-full">
              <CardContent className="p-6 lg:p-8">
                <h3 className="text-xl font-semibold mb-6">Подключается и корректно печатает кассовые документы и отчёты операторов программных кассовых систем:</h3>
                
                <div className="space-y-6">
                  {/* LKassa */}
                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-5 h-5 text-blue-400" />
                      <p className="font-semibold text-white">ООО «ЛВО» (LKassa.by)</p>
                    </div>
                    <p className="text-sm text-gray-300 ml-7">
                      ПКС LIGHT KASSA BEL — идеальная совместимость. <span className="text-blue-400">Действует спецпредложение*</span>
                    </p>
                  </div>

                  {/* Белбланкавыд */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <ExternalLink className="w-4 h-4 text-blue-400" />
                      <p className="font-semibold text-white">РУП «Издательство «Белбланкавыд» (4ek.by)</p>
                    </div>
                    
                    <div className="ml-6 space-y-3">
                      <div className="bg-[#1e293b] rounded-lg p-3">
                        <p className="text-sm font-medium text-gray-200 mb-1">ПКС «Online-касса»</p>
                        <p className="text-xs text-gray-400">Мобильное приложение «Электронный чек 2.0»</p>
                      </div>
                      
                      <div className="bg-[#1e293b] rounded-lg p-3">
                        <p className="text-sm font-medium text-gray-200 mb-2">ПКС «Online-касса Такси»</p>
                        <p className="text-xs text-gray-400 mb-2">работает со всеми популярными агрегаторами такси:</p>
                        <div className="flex flex-wrap gap-2">
                          <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">«A1 Такси» (УП «А1»)</span>
                          <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">«Яндекс Про» (ООО «БелГо Корп»)</span>
                          <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">«Такси Оптима 7069»</span>
                          <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">«Такси To Go 7273»</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* IKASSA */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <ExternalLink className="w-4 h-4 text-blue-400" />
                      <p className="font-semibold text-white">IKASSA Dusik Cloud Taxi</p>
                    </div>
                    <div className="ml-6 bg-[#1e293b] rounded-lg p-3">
                      <p className="text-sm text-gray-300">Мобильное приложение «Taxon4ek: умная касса для такси» (ООО «Фауторес»)</p>
                    </div>
                  </div>

                  {/* Other systems */}
                  <div className="bg-[#1e293b]/50 border border-gray-700 rounded-lg p-4">
                    <p className="font-semibold text-white mb-2">Другие системы</p>
                    <p className="text-sm text-gray-400">
                      Устройство также корректно работает с программными кассами любых других операторов, зарегистрированных на территории РБ.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

// Warranty Section
function WarrantySection() {
  return (
    <section id="warranty" className="py-16 lg:py-24 bg-[#0a0f1c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Гарантия и поддержка в РБ</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          <Card className="bg-[#1e293b]/50 border-gray-800 text-center">
            <CardContent className="p-6 lg:p-8">
              <Clock className="w-10 h-10 text-blue-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Гарантийный срок</h3>
              <p className="text-2xl font-bold text-blue-500">12 месяцев</p>
              <p className="text-sm text-gray-400 mt-2">с даты продажи</p>
            </CardContent>
          </Card>

          <Card className="bg-[#1e293b]/50 border-gray-800 text-center">
            <CardContent className="p-6 lg:p-8">
              <MapPin className="w-10 h-10 text-blue-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Адрес приема-передачи</h3>
              <p className="text-base text-gray-300">г.Минск, ул.Натуралистов, д.3, пом.414</p>
              <div className="flex justify-center gap-4 mt-4">
                <a href="tel:+375173111074" className="text-sm text-blue-400 hover:underline">+375 17 311-10-74</a>
                <a href="tel:+375293586851" className="text-sm text-blue-400 hover:underline">+375 29 358-68-51</a>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#1e293b]/50 border-gray-800 text-center">
            <CardContent className="p-6 lg:p-8">
              <Shield className="w-10 h-10 text-blue-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Официальный поставщик</h3>
              <p className="text-base text-gray-300">ООО «Оплати ЕВ»</p>
              <p className="text-sm text-gray-400 mt-2">УНП 193786008</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

// Compliance Section
function ComplianceSection() {
  const documents = [
    {
      title: 'ТР ТС 004/2011 «О безопасности низковольтного оборудования»',
      subtitle: 'Декларация ЕАЭС № BY/112 11.01.ТР004 000.00 45429 от 11.11.25 (по 04.11.2030)',
      href: '#',
      available: true
    },
    {
      title: 'ТР ТС 020/2011 «Электромагнитная совместимость технических средств»',
      subtitle: 'Декларация ЕАЭС № BY/112 11.01.ТР004 000.00 45429 от 11.11.25 (по 04.11.2030)',
      href: '#',
      available: true
    },
    {
      title: 'ТР 2018/024/BY «Средства электросвязи. Безопасность» (в части Bluetooth)',
      subtitle: 'Декларация РБ – № BY/112 11.01. ТР024 000.00 00140 от 18.02.2025 (по 15.02.2031)',
      href: '#',
      available: false
    }
  ]

  return (
    <section className="py-16 lg:py-24 bg-[#0f172a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Соответствие требованиям</h2>
        </div>

        <div className="space-y-4 max-w-3xl mx-auto">
          {documents.map((doc, idx) => (
            <a 
              key={idx} 
              href={doc.href}
              onClick={(e) => {
                if (!doc.available) {
                  e.preventDefault();
                  alert('Документ в процессе получения');
                }
              }}
              className="block"
            >
              <Card className={`border-gray-800 hover:border-blue-500/50 transition-colors ${
                doc.available ? 'bg-[#1e293b]/50 cursor-pointer' : 'bg-[#1e293b]/30 cursor-default'
              }`}>
                <CardContent className="p-4 lg:p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <FileText className="w-8 h-8 text-blue-500 flex-shrink-0" />
                    <div>
                      <p className="text-base font-medium">{doc.title}</p>
                      <p className="text-sm text-gray-400">{doc.subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-blue-500">
                    <span className="text-sm">PDF</span>
                    <Download className="w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

// Reviews Section
function ReviewsSection() {
  const reviews = [
    {
      text: 'Отличный принтер! Используем в курьерской службе уже 3 месяца. Батарея держит весь день. Очень доволен!',
      author: 'Александр П.',
      company: 'Логистическая компания'
    },
    {
      text: 'Компактный и надежный. Идеально подходит для нашей выездной торговли. Печать быстрая, качество отличное.',
      author: 'Мария К.',
      company: 'Розничный магазин'
    },
    {
      text: 'Простая настройка, работает с нашим ПО без проблем. Скорость печати впечатляет. Рекомендую!',
      author: 'Дмитрий С.',
      company: 'IT директор'
    }
  ]

  return (
    <section id="reviews" className="py-16 lg:py-24 bg-[#0a0f1c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Что говорят клиенты</h2>
          <p className="text-lg text-gray-400">использующие принтер LS5810 в своей работе</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <Card key={idx} className="bg-[#1e293b]/50 border-gray-800">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-base text-gray-300 mb-6 italic">"{review.text}"</p>
                <div>
                  <p className="font-semibold">{review.author}</p>
                  <p className="text-sm text-gray-400">{review.company}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

// Contact Section
function ContactSection() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-[#0f172a] to-[#0a0f1c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Нужна консультация?</h2>
          <p className="text-lg text-gray-400">Наши специалисты помогут и ответят на все вопросы</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 lg:gap-8">
          <a href="mailto:support-oplati-ev@lwo.by" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
            <Mail className="w-5 h-5 text-blue-500" />
            <span>support-oplati-ev@lwo.by</span>
          </a>
          <a href="tel:+375173111074" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
            <Phone className="w-5 h-5 text-blue-500" />
            <span>+375 17 311-10-74</span>
          </a>
          <a href="tel:+375293586851" className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
            <Phone className="w-5 h-5 text-blue-500" />
            <span>+375 29 358-68-51</span>
          </a>
        </div>
      </div>
    </section>
  )
}

// Specs Section
function SpecsSection() {
  const specs = [
    { label: 'Метод печати', value: 'Линейная термопечать' },
    { label: 'Разрешение печати', value: '203 DPI (8 точек/мм)' },
    { label: 'Скорость печати', value: '70 мм/сек' },
    { label: 'Ширина бумаги', value: '57,5 ± 0,5 мм' },
    { label: 'Ширина печати', value: '48 мм' },
    { label: 'Диаметр рулона', value: 'Max 43 мм' },
    { label: 'Адаптер питания', value: 'Вход: AC 100-240В, 50～60Гц; Выход: DC 5В/1А' },
    { label: 'Датчики контроля', value: 'наличия бумаги/открытия крышки' },
    { label: 'Размеры', value: '11,2×8,3×5,3 см' },
    { label: 'Вес', value: '257 г (без рулона)' },
    { label: 'Батарея', value: '1500 мАч, 7.4 В Li-ion' },
    { label: 'Интерфейсы', value: 'Bluetooth 2.0/4.0, USB Type-C' },
    { label: 'Время зарядки', value: '2-3 часа' },
    { label: 'Температура использования', value: '0℃~ 45℃ при отн. влажности 10%~80%' },
    { label: 'Температура хранения', value: '-10℃~ 60℃ при отн. влажности 10%~90%' },
    { label: 'Кодировка', value: 'PC866 (Cyrillic#2) — по умолчанию' },
    { label: 'Поддержка ESC/POS команд', value: 'Да' },
  ]

  return (
    <section id="specs" className="py-16 lg:py-24 bg-[#0f172a]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Технические характеристики</h2>
        </div>

        <Card className="bg-[#1e293b]/50 border-gray-800">
          <CardContent className="p-0">
            {specs.map((spec, idx) => (
              <div 
                key={idx} 
                className={`flex justify-between items-center p-4 ${
                  idx !== specs.length - 1 ? 'border-b border-gray-700' : ''
                }`}
              >
                <span className="text-gray-400">{spec.label}</span>
                <span className="text-white text-right max-w-[60%]">{spec.value}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="py-12 lg:py-16 bg-[#0a0f1c] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {/* Company info */}
          <div>
            <img src="/images/logo-oplati.png" alt="Логотип Оплати ЕВ" className="h-16 w-auto mb-4" />
            <div className="space-y-2 text-sm text-gray-400">
              <a href="tel:+375173111074" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                +375 17 311-10-74
              </a>
              <a href="tel:+375293586851" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                +375 29 358-68-51
              </a>
              <a href="mailto:support-oplati-ev@lwo.by" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                support-oplati-ev@lwo.by
              </a>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5" />
                220012, г.Минск, ул.Натуралистов, д.3, пом.414
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 opacity-50" />
                <span className="text-gray-500">юрид. адрес: 220002, г. Минск, ул. Кропоткина, д. 91, пом. 14, каб. 17</span>
              </p>
              <p>УНП: 193786008</p>
              <p>Режим работы: Пн-Пт: 9:00 - 18:00</p>
            </div>
          </div>

          {/* Documents */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Документы</h4>
            <div className="space-y-2">
              <a href="#" className="block text-sm text-gray-400 hover:text-white transition-colors">
                Руководство по эксплуатации
              </a>
              <a href="#" className="block text-sm text-gray-400 hover:text-white transition-colors">
                Политика в отношении обработки персональных данных
              </a>
              <a href="#" className="block text-sm text-gray-400 hover:text-white transition-colors">
                Декларации/сертификаты соответствия
              </a>
              <a href="#" className="block text-sm text-gray-400 hover:text-white transition-colors">
                Предложение дистрибьюторам
              </a>
              <a href="#" className="block text-sm text-gray-400 hover:text-white transition-colors">
                Дополнительные инструкции/утилиты
              </a>
            </div>
          </div>

          {/* Empty column for balance */}
          <div />
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-sm text-gray-500">
            © 2026 ООО "ОПЛАТИ ЕВ". Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default App
