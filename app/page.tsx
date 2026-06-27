'use client';

import { useState } from 'react' 
import { Button } from '@/components/ui/button'
import Image from 'next/image'

export default function Page() {
  const [activeNav, setActiveNav] = useState('hero');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  const scrollToSection = (sectionId: string) => {
    setActiveNav(sectionId);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { id: 'organizer', label: 'Ban tổ chức' },
    { id: 'who', label: 'Sự kiện này dành cho' },
    { id: 'agenda', label: 'Agenda sự kiện' },
  ];

  const registerItem = { id: 'form', label: 'Đăng ký Ngay' };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-amber-300/30 shadow-sm">
        <div className="px-4 md:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16">
            <div className="text-xl font-bold">
              <span className="text-amber-600">MADE BY</span>
              <span className="text-amber-900 ml-2">VIETNAM DAY</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden lg:flex gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${activeNav === item.id
                      ? 'bg-amber-600 text-white'
                      : 'text-amber-900 hover:text-amber-700'
                      }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Register Button - Prominent */}
              <button
                onClick={() => scrollToSection(registerItem.id)}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-6 py-2 rounded-lg text-sm font-bold transition-all transform hover:scale-105 hover:shadow-lg active:scale-95 shadow-md"
              >
                {registerItem.label}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO Section */}
      <section id="hero" className="py-20 px-4 md:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block bg-amber-200/40 border border-amber-400/60 rounded-full px-4 py-2 mb-6">
            <span className="text-amber-900 text-sm font-semibold uppercase tracking-wide">
              Chuỗi sự kiện 06 – 08.08.2026
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-amber-900">MADE BY</span>
            <br />
            <span className="text-amber-600">VIETNAM DAY 2026</span>
          </h1>
          <p className="text-xl text-amber-800 mb-8">
            Truyền cảm hứng và vinh danh dấu ấn thương hiệu Việt
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-8 max-w-2xl mx-auto">
            <div className="bg-white/60 border border-amber-300/40 rounded-lg p-4 shadow-sm">
              <div className="text-amber-700 font-semibold mb-1">📅 07–08/08</div>
              <div className="text-amber-800 text-sm">Triển lãm WTC Bình Dương</div>
            </div>
            <div className="bg-white/60 border border-amber-300/40 rounded-lg p-4 shadow-sm">
              <div className="text-amber-700 font-semibold mb-1">🏆 08/08</div>
              <div className="text-amber-800 text-sm">Lễ Vinh Danh tại HTV TP.HCM</div>
            </div>
          </div>

          <button
            onClick={() => scrollToSection('form')}
            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all transform hover:scale-105"
          >
            Đăng ký tư vấn miễn phí →
          </button>
          <p className="text-gray-400 text-sm mt-4">
            Số lượng có hạn — Chỉ 50 suất Gói 1 và 25 suất Gói 2
          </p>
        </div>
      </section>

      {/* OVERVIEW Section */}
      <section id="overview" className="py-20 px-4 md:px-8 lg:px-12 bg-white/30">
        {/* Thêm class text-center vào thẻ div này để căn giữa cả h2 và p */}
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-amber-900 mb-4">
            Cách để hàng triệu người biết đến thương hiệu của bạn
          </h2>
          {/* Thêm max-w-3xl và mx-auto để khối chữ dài khi căn giữa không bị tràn hết màn hình, nhìn chuẩn UX hơn */}
          <p className="text-amber-800 text-lg mb-12 max-w-3xl mx-auto">
            Bạn là Doanh Nghiệp Việt có nội lực thực sự. Sản phẩm/Giải pháp của bạn đã chinh phục khách hàng.
            Nhưng thị trường rộng lớn hơn vẫn chưa biết tên bạn.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: '📺', title: 'Sóng truyền hình quốc gia', desc: 'HTV1 & HTV9' },
                  { icon: '👥', title: 'Hàng triệu người xem', desc: 'Tiếp cận rộng' },
                  { icon: '🏢', title: 'Cộng đồng DN lớn nhất', desc: 'Miền Nam & toàn quốc' },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white/60 border border-amber-300/40 rounded-lg p-4 hover:bg-white/80 transition-colors shadow-sm">
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <h3 className="text-amber-900 font-semibold mb-1 text-sm">{item.title}</h3>
                    <p className="text-amber-700 text-xs">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg border border-amber-200/50">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/z7982153149159_350d97ca3e7b499ff3d1e11860619095-1HtTCBTSZzrDMRgVKKhdPQZWZfv854.jpg"
                alt="Made By Vietnam Day - Event Overview"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>

          <div className="rounded-lg overflow-hidden shadow-lg border border-amber-200/50">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/z7982153196049_ffc43134883c7ab5bd145433b7489bdd-gYOX7j9SjHJsu3o7fwKu1syyRCcJtF.jpg"
              alt="Made By Vietnam Day - Award Ceremony"
              className="w-full h-64 object-cover"
            />
          </div>
        </div>
      </section>

      {/* ORGANIZER Section */}
      <section id="organizer" className="py-20 px-4 md:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-900 mb-4">Ai đứng sau sự kiện này?</h2>
            <p className="text-amber-800 text-lg font-medium">Liên hợp các tổ chức hàng đầu Việt Nam</p>
          </div>

          {/* 2-2-3 Grid Layout */}
          <div>
            {/* First row - 2 partners */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {[
                {
                  name: 'HTV',
                  desc: 'Đài Phát Thanh & Truyền Hình TP.HCM',
                  icon: '📺'
                },
                {
                  name: 'VDCA',
                  desc: 'Hiệp hội Chuyển đổi số Việt Nam',
                  icon: '🌐'
                },
              ].map((org, idx) => (
                <div key={idx} className="bg-white/70 border-2 border-amber-400/60 rounded-xl p-6 shadow-md hover:shadow-lg hover:border-amber-500 transition-all text-center">
                  <div className="text-5xl mb-3 flex justify-center">{org.icon}</div>
                  <h3 className="text-amber-900 font-bold text-xl mb-2">{org.name}</h3>
                  <p className="text-amber-800 text-sm">{org.desc}</p>
                </div>
              ))}
            </div>

            {/* Second row - 2 partners */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {[
                {
                  name: 'HIDS',
                  desc: 'Viện Nghiên cứu Phát triển TP.HCM',
                  icon: '🔬'
                },
                {
                  name: 'GIBA',
                  desc: 'Hiệp hội DN Hàng Việt',
                  icon: '🏆'
                },
              ].map((org, idx) => (
                <div key={idx} className="bg-white/70 border-2 border-amber-400/60 rounded-xl p-6 shadow-md hover:shadow-lg hover:border-amber-500 transition-all text-center">
                  <div className="text-5xl mb-3 flex justify-center">{org.icon}</div>
                  <h3 className="text-amber-900 font-bold text-xl mb-2">{org.name}</h3>
                  <p className="text-amber-800 text-sm">{org.desc}</p>
                </div>
              ))}
            </div>

            {/* Third row - 3 partners */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: 'TikTok Shop',
                  desc: 'Đối tác truyền thông',
                  icon: '📱'
                },
                {
                  name: 'NAVEE / Focus Media',
                  desc: 'Đối tác truyền thông',
                  icon: '🎬'
                },
                {
                  name: 'Global Mind Media',
                  desc: 'Đơn vị thực hiện',
                  icon: '🌍'
                },
              ].map((org, idx) => (
                <div key={idx} className="bg-white/70 border-2 border-amber-400/60 rounded-xl p-6 shadow-md hover:shadow-lg hover:border-amber-500 transition-all text-center">
                  <div className="text-5xl mb-3 flex justify-center">{org.icon}</div>
                  <h3 className="text-amber-900 font-bold text-xl mb-2">{org.name}</h3>
                  <p className="text-amber-800 text-sm">{org.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHO Section */}
      <section id="who" className="py-20 px-4 md:px-8 lg:px-12 bg-white/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-900">Sự kiện này dành cho ai?</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="grid md:grid-cols-1 gap-4">
              {[
                { title: 'Doanh nghiệp sản xuất Việt', desc: 'Có sản phẩm hoàn thiện, muốn mở rộng nhận diện thương hiệu' },
                { title: 'Doanh nghiệp nông sản', desc: 'Sản phẩm đã chinh phục khách hàng, cần vươn toàn quốc' },
                { title: 'Thương hiệu hàng tiêu dùng', desc: '100% vốn Việt Nam, muốn được vinh danh chính thức' },
                { title: 'Doanh nghiệp dịch vụ & giải pháp', desc: 'Tiếp cận cộng đồng DN và nhà đầu tư trong 1 sự kiện' },
              ].map((item, idx) => (
                <div key={idx} className="bg-white/70 border-l-4 border-amber-600 rounded-lg p-5 hover:bg-white transition-colors shadow-sm">
                  <h3 className="text-amber-900 font-semibold mb-2 text-base">{item.title}</h3>
                  <p className="text-amber-800 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg border border-amber-200/50">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/z7982153145191_e81fc29f05ff3095feab81531f2356d9-5HEhY1IwrDEKW9QMKzCiqJIcBtU2wX.jpg"
                alt="Made By Vietnam Day - Forum Opening"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS Section */}
      <section id="benefits" className="py-20 px-4 md:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-900">Tại sao không thể bỏ lỡ?</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              {[
                {
                  num: '1',
                  title: 'Xuất hiện trên sóng quốc gia — HTV1 & HTV9',
                  desc: 'Logo, hình ảnh vinh danh và TVC được phát sóng trực tiếp trên giờ vàng HTV9'
                },
                {
                  num: '2',
                  title: 'Tiếp cận hàng triệu người qua TikTok & 500+ tòa nhà',
                  desc: 'Hashtag thương hiệu + màn hình thang máy toàn quốc trong 2 tuần sau sự kiện'
                },
                {
                  num: '3',
                  title: 'Cúp & Chứng nhận Made By Vietnam Awards 2026',
                  desc: 'Nhận cúp chính thức trên sân khấu HTV — tài sản thương hiệu dùng lâu dài'
                },
                {
                  num: '4',
                  title: 'Gặp gỡ cộng đồng DN & nhà đầu tư trong 1 ngày',
                  desc: 'Tiệc kết nối VIP + triển lãm + hội thảo — tiết kiệm thời gian, tối đa cơ hội'
                },
              ].map((benefit, idx) => (
                <div key={idx} className="flex gap-4 bg-white/60 border border-amber-300/40 rounded-lg p-5 hover:bg-white transition-colors shadow-sm">
                  <div className="flex-shrink-0 w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">{benefit.num}</span>
                  </div>
                  <div>
                    <h3 className="text-amber-900 font-semibold mb-1 text-sm">{benefit.title}</h3>
                    <p className="text-amber-800 text-sm">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg border border-amber-200/50">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/z7982153147249_e26345512fadca8d45955da5ed2cb187-ORVvkLaW3iRINnRAbfZC33ZNIkp7HI.jpg"
                alt="Made By Vietnam Day - Award Ceremony"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO Section */}
      <section id="video" className="py-20 px-4 md:px-8 lg:px-12 bg-gradient-to-r from-red-100/30 to-amber-100/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-900">Video Sự Kiện</h2>
          </div>

          <div className="relative w-full aspect-video rounded-xl overflow-hidden border-2 border-amber-400/40 group shadow-lg">
            {!isVideoPlaying ? (
              <div>
                <img
                  src="https://img.youtube.com/vi/ogSznlcgLJw/maxresdefault.jpg"
                  alt="Made By Vietnam Day 2026 Event"
                  className="w-full h-full object-cover"
                />
                <div
                  onClick={() => setIsVideoPlaying(true)}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer hover:bg-black/20 transition-colors"
                >
                  <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors transform hover:scale-110">
                    <svg
                      className="w-8 h-8 text-white ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            ) : (
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/ogSznlcgLJw?autoplay=1"
                title="Made By Vietnam Day 2026 Event"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            )}
          </div>

          <p className="text-center text-amber-800 mt-6 font-medium">
            Xem lại các khoảnh khắc nổi bật từ sự kiện Made By Vietnam Day 2025
          </p>
        </div>
      </section>

      {/* AGENDA Section */}
      <section id="agenda" className="py-20 px-4 md:px-8 lg:px-12 bg-[#faf8f3]">
        <div className="max-w-6xl mx-auto">

          {/* Tiêu đề chính */}
          <div className="text-left mb-8">
            <h2 className="text-4xl font-extrabold text-[#2d3e50] tracking-tight">Agenda sự kiện</h2>
          </div>

          {/* Thanh chuyển đổi Tab Ngày 07/08 & 08/08 */}
          <div className="flex flex-wrap gap-4 mb-12">
            {[
              '07/08 — Khai mạc Triển lãm',
              '08/08 — Hội thảo & Lễ Vinh Danh'
            ].map((tabLabel, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`px-6 py-3 rounded-full text-[15px] font-bold transition-all duration-200 border ${activeTab === idx
                    ? 'bg-[#0a2540] text-[#f5a623] border-[#0a2540] shadow-md'
                    : 'bg-white text-[#4a5f7f] border-gray-200 hover:border-gray-300'
                  }`}
              >
                {tabLabel}
              </button>
            ))}
          </div>

          {/* Danh sách lịch trình chi tiết tương thích dữ liệu */}
          <div className="bg-transparent space-y-0 mb-16">
            {[
              {
                // Dữ liệu ngày 07/08
                schedule: [
                  {
                    time: '08:00',
                    title: 'Đón tiếp đại biểu & doanh nghiệp',
                    desc: 'Check-in, tham quan gian hàng, kết nối sơ bộ'
                  },
                  {
                    time: '09:00',
                    title: 'Lễ Khai mạc Made By Vietnam Expo 2026',
                    desc: 'Phát biểu khai mạc, cắt băng, TVC doanh nghiệp chiếu trên màn hình LED & OOH ngoài trời',
                    tag: 'Trực tiếp'
                  },
                  {
                    time: '10:00',
                    title: 'Tham quan triển lãm — Kết nối giao thương',
                    desc: 'Các doanh nghiệp trưng bày sản phẩm & giải pháp, kết nối B2B trực tiếp'
                  },
                  {
                    time: '14:00',
                    title: 'Hội thảo chuyên đề buổi chiều',
                    desc: 'Marketing, Chuyển đổi số, Ứng dụng AI, Phát triển xanh & Kết nối đầu tư'
                  },
                  {
                    time: '17:00',
                    title: 'Tiệc kết nối VIP',
                    desc: 'Dành riêng cho Gói Tài trợ 1 — gặp gỡ, giao lưu, mở rộng quan hệ kinh doanh',
                    tag: 'VIP only'
                  },
                ]
              },
              {
                // Dữ liệu ngày 08/08
                schedule: [
                  {
                    time: '08:00',
                    title: 'Triển lãm ngày 2 & Hội thảo sáng',
                    desc: 'Tiếp tục kết nối giao thương, các phiên hội thảo chuyên sâu'
                  },
                  {
                    time: '14:00',
                    title: 'Doanh nghiệp chia sẻ trên sân khấu',
                    desc: 'Đại diện doanh nghiệp chia sẻ câu chuyện thương hiệu trước khán giả trực tiếp (Gói 1)'
                  },
                  {
                    time: '18:00',
                    title: 'Đón tiếp tại Đài HTV TP.HCM',
                    desc: 'TVC doanh nghiệp chiếu trên màn hình LED & OOH ngoài trời HTV'
                  },
                  {
                    time: '19:30',
                    title: 'Lễ Vinh Danh Made By Vietnam Awards 2026',
                    desc: 'Xướng tên, trao cúp/chứng nhận trên sân khấu HTV. Logo hiển thị màn hình LED. Ghi hình & phỏng vấn trực tiếp.',
                    tag: 'Truyền hình trực tiếp — HTV1 & HTV9'
                  },
                ]
              }
            ][activeTab].schedule.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-6 md:gap-10 py-6 border-b border-gray-200/80 last:border-0"
              >
                {/* Cột mốc thời gian */}
                <div className="text-[#cda45e] font-bold text-[17px] min-w-[60px] pt-0.5">
                  {item.time}
                </div>

                {/* Cột tiêu đề, mô tả và badge */}
                <div className="flex-1 space-y-1.5">
                  <h4 className="text-[17px] font-bold text-[#1a1a1a] tracking-tight">
                    {item.title}
                  </h4>

                  <p className="text-[#595959] text-[15px] leading-relaxed font-medium">
                    {item.desc}
                  </p>

                  {item.tag && (
                    <div className="pt-1">
                      <span className="inline-block bg-[#fcefe9] text-[#e0533c] text-xs font-bold px-3 py-1 rounded-md">
                        {item.tag}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Khối hình ảnh đi kèm */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-lg overflow-hidden shadow-lg border border-amber-200/50">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/z7982153189051_0f66ddcb227cfea97962625316fe929c-6DKWDeSbT0ldRHqkxTPNtOEDDyl6cG.jpg"
                alt="Made By Vietnam Day - Awards Ceremony"
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg border border-amber-200/50">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/z7982153198629_ed197cac9361bdbd1b3a4c5f2dd8624b-Sar3r2ULdP1bpaNd8CVVphWJX7DQul.jpg"
                alt="Made By Vietnam Day - Robot Award"
                className="w-full h-48 object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* PACKAGES Section */}
      <section id="packages" className="py-20 px-4 md:px-8 lg:px-12 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-900 mb-4">Gói Tham Gia</h2>
            <p className="text-amber-800 font-medium">BTC tư vấn gói phù hợp sau khi nhận thông tin</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                featured: true,
                badge: 'TOÀN DIỆN NHẤT',
                name: 'Gói Tài Trợ 1',
                slots: 'Chỉ 50 suất',
                highlights: [
                  'Gian hàng triển lãm 6m×3m',
                  'Tiệc kết nối VIP với cộng đồng DN',
                  'Chia sẻ & vinh danh trên sân khấu',
                  '6 vé tham dự Lễ Vinh Danh tại HTV',
                  'TVC 30s–1 phút chiếu trên màn hình LED',
                  'Phát sóng truyền hình trực tiếp',
                  'Chiết khấu 20% booking truyền thông HTV',
                ]
              },
              {
                featured: false,
                name: 'Gói Tài Trợ 2',
                slots: 'Chỉ 25 suất',
                highlights: [
                  'Gian hàng triển lãm 3m×3m',
                  'Tham dự hội thảo chuyên đề',
                  '3 vé tham dự Lễ Vinh Danh',
                  'Logo xuất hiện màn hình LED sân khấu',
                  'Bài viết giới thiệu trên HTV Online',
                  'Màn hình thang máy 500+ tòa nhà',
                  'Chiết khấu 10% booking truyền thông HTV',
                ]
              }
            ].map((pkg, idx) => (
              <div
                key={idx}
                className={`rounded-lg overflow-hidden shadow-lg ${pkg.featured
                  ? 'border-2 border-amber-600 ring-2 ring-amber-600/20'
                  : 'border border-amber-300/40'
                  }`}
              >
                <div className={`px-6 py-6 ${pkg.featured
                  ? 'bg-gradient-to-r from-amber-700 to-amber-600'
                  : 'bg-gradient-to-r from-amber-100 to-orange-50'
                  }`}>
                  {pkg.badge && (
                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${pkg.featured
                      ? 'bg-white text-amber-700'
                      : 'bg-amber-600 text-white'
                      }`}>
                      {pkg.badge}
                    </div>
                  )}
                  <h3 className={`text-2xl font-bold mb-2 ${pkg.featured ? 'text-white' : 'text-amber-900'
                    }`}>{pkg.name}</h3>
                  <p className={`text-sm ${pkg.featured ? 'text-amber-100' : 'text-amber-800'
                    }`}>{pkg.slots}</p>
                </div>
                <div className={`px-6 py-6 ${pkg.featured ? 'bg-white/90' : 'bg-white/70'
                  }`}>
                  <ul className="space-y-3">
                    {pkg.highlights.map((item, i) => (
                      <li key={i} className="flex gap-3 text-amber-900">
                        <span className="text-red-600 font-bold flex-shrink-0">✓</span>
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM Section */}
      <section id="form" className="py-20 px-4 md:px-8 lg:px-12">
        <div className="max-w-2xl mx-auto bg-gradient-to-br from-white to-amber-50 rounded-xl p-8 border border-amber-300/60 shadow-lg">
          <h2 className="text-3xl font-bold text-amber-900 mb-2">Đăng ký tư vấn miễn phí</h2>
          <p className="text-amber-800 mb-8 font-medium">
            BTC sẽ liên hệ trong vòng 24 giờ để đánh giá tiêu chí và tư vấn gói phù hợp
          </p>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Cảm ơn bạn đã đăng ký! BTC sẽ liên hệ trong 24 giờ.'); }}>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Họ và tên *"
                className="bg-white border border-amber-300/60 rounded-lg px-4 py-3 text-amber-900 placeholder-amber-600/60 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                required
              />
              <input
                type="email"
                placeholder="Email *"
                className="bg-white border border-amber-300/60 rounded-lg px-4 py-3 text-amber-900 placeholder-amber-600/60 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="tel"
                placeholder="Số điện thoại *"
                className="bg-white border border-amber-300/60 rounded-lg px-4 py-3 text-amber-900 placeholder-amber-600/60 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                required
              />
              <input
                type="text"
                placeholder="Tên công ty *"
                className="bg-white border border-amber-300/60 rounded-lg px-4 py-3 text-amber-900 placeholder-amber-600/60 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                required
              />
            </div>

            <select
              className="w-full bg-white border border-amber-300/60 rounded-lg px-4 py-3 text-amber-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
              required
            >
              <option value="">Chọn chức vụ *</option>
              <option value="ceo">Lãnh đạo (CEO / Giám đốc)</option>
              <option value="director">Vị trí quyết định</option>
              <option value="manager">Marketing / Sales Manager</option>
              <option value="other">Khác</option>
            </select>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 rounded-lg transition-all transform hover:scale-105 shadow-md"
            >
              Gửi đăng ký tư vấn →
            </button>

            <p className="text-amber-700 text-xs text-center">
              Thông tin của bạn được bảo mật và chỉ dùng để BTC liên hệ tư vấn
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900/80 border-t border-amber-700/30 py-12 px-4 md:px-8 lg:px-12">
        <div className="w-full text-center text-amber-50">
          <p className="mb-2 font-medium">Made By Vietnam Day 2026 — Truyền cảm hứng và vinh danh dấu ấn thương hiệu Việt</p>
          <p className="text-sm text-amber-100">© 2026 Global Mind Media. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
