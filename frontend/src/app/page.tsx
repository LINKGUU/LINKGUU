
const languages = [
  {
    flag: "🇬🇧",
    name: "English",
    subtitle: "Tiếng Anh",
    level: "CEFR A1 – C2",
    description: "Phát triển khả năng nghe, nói, đọc và viết tiếng Anh từ cơ bản đến nâng cao.",
    color: "blue",
    href: "#english",
  },
  {
    flag: "🇨🇳",
    name: "中文",
    subtitle: "Tiếng Trung",
    level: "HSK 1 – 9",
    description: "Học Pinyin, thanh điệu, chữ Hán và giao tiếp tiếng Trung thực tế.",
    color: "orange",
    href: "#chinese",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#" className="text-2xl font-black tracking-tight text-blue-700">
            LINK<span className="text-orange-500">GUU</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#home" className="hover:text-blue-700">Trang chủ</a>
            <a href="#courses" className="hover:text-blue-700">Khóa học</a>
            <a href="#features" className="hover:text-blue-700">Tính năng</a>
            <a href="#about" className="hover:text-blue-700">Giới thiệu</a>
          </nav>

          <div className="flex items-center gap-3">
            <a href="/login" className="hidden text-sm font-semibold text-slate-700 sm:block">
              Đăng nhập
            </a>
            <a
              href="/register"
              className="rounded-full bg-blue-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800"
            >
              Bắt đầu học
            </a>
          </div>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="mb-6 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              ✨ Nền tảng học ngoại ngữ thế hệ mới
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">
              Kết nối tri thức.
              <span className="block text-blue-700">Chinh phục ngôn ngữ.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Khám phá thế giới ngôn ngữ cùng LINKGUU. Học tập linh hoạt,
              luyện tập thông minh và từng bước tự tin giao tiếp.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#courses"
                className="rounded-full bg-blue-700 px-7 py-3.5 font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-800"
              >
                Khám phá khóa học →
              </a>
              <a
                href="#about"
                className="rounded-full border border-slate-300 px-7 py-3.5 font-bold text-slate-700 transition hover:bg-slate-50"
              >
                Tìm hiểu thêm
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 text-sm">
              <div>
                <p className="text-2xl font-black text-blue-700">02</p>
                <p className="text-slate-500">Ngôn ngữ khởi đầu</p>
              </div>
              <div>
                <p className="text-2xl font-black text-blue-700">4</p>
                <p className="text-slate-500">Kỹ năng toàn diện</p>
              </div>
              <div>
                <p className="text-2xl font-black text-blue-700">AI</p>
                <p className="text-slate-500">Hỗ trợ học tập</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-blue-100 blur-3xl" />
            <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-orange-100 blur-3xl" />

            <div className="relative rounded-[2rem] border border-slate-100 bg-gradient-to-br from-blue-50 via-white to-orange-50 p-7 shadow-2xl shadow-blue-100">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-500">YOUR LEARNING JOURNEY</p>
                  <h2 className="mt-1 text-xl font-black">Hành trình của bạn</h2>
                </div>
                <span className="rounded-xl bg-white p-3 text-2xl shadow-sm">🌍</span>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">🇬🇧</span>
                    <div className="flex-1">
                      <p className="font-bold">English Learning</p>
                      <p className="text-sm text-slate-500">CEFR A1 – C2</p>
                    </div>
                    <span className="text-blue-700">→</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">🇨🇳</span>
                    <div className="flex-1">
                      <p className="font-bold">Chinese Learning</p>
                      <p className="text-sm text-slate-500">HSK 1 – 9</p>
                    </div>
                    <span className="text-orange-500">→</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-900 p-5 text-white">
                  <p className="text-sm text-blue-200">LEARN EVERY DAY</p>
                  <p className="mt-2 text-xl font-bold">Small steps. Big progress.</p>
                  <p className="mt-1 text-sm text-slate-300">
                    Học mỗi ngày, tiến bộ từng bước.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="courses" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-bold uppercase tracking-widest text-blue-700">Our Languages</p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            Chọn ngôn ngữ bạn muốn chinh phục
          </h2>
          <p className="mt-4 leading-7 text-slate-500">
            Bắt đầu với tiếng Anh và tiếng Trung. Nhiều ngôn ngữ khác sẽ được
            mở rộng trong các giai đoạn tiếp theo.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {languages.map((language) => (
            <article
              key={language.name}
              id={language.color === "blue" ? "english" : "chinese"}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-6xl">{language.flag}</span>
                <span className={`rounded-full px-4 py-2 text-sm font-bold ${
                  language.color === "blue"
                    ? "bg-blue-50 text-blue-700"
                    : "bg-orange-50 text-orange-700"
                }`}>
                  {language.level}
                </span>
              </div>

              <h3 className="mt-7 text-3xl font-black">{language.name}</h3>
              <p className="mt-1 font-semibold text-slate-500">{language.subtitle}</p>
              <p className="mt-5 leading-7 text-slate-600">{language.description}</p>

              <a
                href="/register"
                className={`mt-8 inline-flex rounded-full px-6 py-3 font-bold text-white transition ${
                  language.color === "blue"
                    ? "bg-blue-700 hover:bg-blue-800"
                    : "bg-orange-500 hover:bg-orange-600"
                }`}
              >
                Khám phá ngay →
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="features" className="bg-slate-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-widest text-blue-300">Why LINKGUU</p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              Học tập theo cách của bạn
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["🎧", "Luyện nghe", "Làm quen với âm thanh và ngữ điệu tự nhiên."],
              ["🎙️", "Luyện nói", "Từng bước cải thiện khả năng giao tiếp."],
              ["📖", "Đọc và viết", "Phát triển vốn từ và khả năng diễn đạt."],
              ["🤖", "AI hỗ trợ", "Định hướng học tập và luyện tập thông minh."],
            ].map(([icon, title, description]) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="text-4xl">{icon}</span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 py-20 text-center">
        <p className="font-bold uppercase tracking-widest text-blue-700">LINKGUU</p>
        <h2 className="mt-3 text-3xl font-black md:text-4xl">
          Connect. Learn. Speak.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
          LINKGUU hướng đến xây dựng một hệ sinh thái học ngoại ngữ đa ngôn ngữ,
          nơi người học có thể tiếp cận kiến thức, rèn luyện kỹ năng và mở rộng
          cơ hội kết nối với thế giới.
        </p>
      </section>

      <footer className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-slate-200 px-5 py-8 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-xl font-black text-blue-700">
            LINK<span className="text-orange-500">GUU</span>
          </p>
          <p className="text-sm text-slate-500">
            © 2026 LINKGUU. Connect. Learn. Speak.
          </p>
        </div>
      </footer>
    </main>
  );
}
