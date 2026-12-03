
const courses = [
  {
    flag: "🇬🇧",
    name: "English",
    subtitle: "Tiếng Anh",
    level: "CEFR A1 – C2",
    description: "Phát triển toàn diện kỹ năng nghe, nói, đọc, viết từ cơ bản đến nâng cao.",
    id: "english",
  },
  {
    flag: "🇨🇳",
    name: "Chinese",
    subtitle: "Tiếng Trung",
    level: "HSK 1 – 9",
    description: "Học Pinyin, thanh điệu, chữ Hán và giao tiếp tiếng Trung thực tế.",
    id: "chinese",
  },
];

const features = [
  ["🎧", "Listening", "Luyện nghe và nhận biết ngữ điệu tự nhiên."],
  ["🎙️", "Speaking", "Thực hành phát âm và giao tiếp."],
  ["📖", "Reading", "Phát triển vốn từ và khả năng đọc hiểu."],
  ["✍️", "Writing", "Rèn luyện ngữ pháp và kỹ năng viết."],
];

export default function Home() {
  return (
    <main
      className="min-h-screen bg-[#F7F8FA] text-[#19345C]"
      style={{ fontFamily: "Segoe UI, Arial, Helvetica, sans-serif" }}
    >
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#home" className="text-2xl font-bold tracking-tight">
            LINK<span className="text-[#4776B8]">GUU</span>
          </a>

          <nav className="hidden gap-9 text-sm font-medium text-slate-600 md:flex">
            <a href="#home" className="hover:text-[#4776B8]">Trang chủ</a>
            <a href="#courses" className="hover:text-[#4776B8]">Khóa học</a>
            <a href="#features" className="hover:text-[#4776B8]">Tính năng</a>
            <a href="#about" className="hover:text-[#4776B8]">Giới thiệu</a>
          </nav>

          <div className="flex items-center gap-4">
            <a href="/login" className="hidden text-sm font-semibold text-slate-600 sm:block">
              Đăng nhập
            </a>
            <a href="/register" className="rounded-lg bg-[#19345C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#294D7B]">
              Bắt đầu học
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-widest text-[#4776B8]">
              LANGUAGE LEARNING PLATFORM
            </p>

            <h1 className="mt-7 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Học ngoại ngữ.
              <span className="mt-2 block text-[#4776B8]">
                Kết nối thế giới.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Khám phá phương pháp học ngoại ngữ linh hoạt, phát triển kỹ năng
              toàn diện và tự tin giao tiếp cùng LINKGUU.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#courses" className="rounded-lg bg-[#19345C] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#294D7B]">
                Khám phá khóa học →
              </a>
              <a href="#about" className="rounded-lg border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-[#19345C] transition hover:bg-slate-50">
                Tìm hiểu thêm
              </a>
            </div>

            <div className="mt-14 grid max-w-lg grid-cols-3 border-t border-slate-200 pt-8">
              <div>
                <p className="text-2xl font-semibold">02</p>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">Ngôn ngữ</p>
              </div>
              <div>
                <p className="text-2xl font-semibold">04</p>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">Kỹ năng</p>
              </div>
              <div>
                <p className="text-2xl font-semibold">AI</p>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">Hỗ trợ học tập</p>
              </div>
            </div>
          </div>

          {/* LEARNING PANEL */}
          <div className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-7 sm:p-9">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-widest text-slate-500">
                  YOUR LEARNING SPACE
                </p>
                <h2 className="mt-2 text-2xl font-semibold">Bắt đầu hành trình</h2>
              </div>
              <span className="text-3xl">🌍</span>
            </div>

            <p className="mt-4 leading-7 text-slate-600">
              Chọn ngôn ngữ phù hợp với mục tiêu học tập của bạn.
            </p>

            <div className="mt-8 space-y-4">
              {courses.map((course) => (
                <a
                  key={course.id}
                  href={`#${course.id}`}
                  className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-[#4776B8] hover:shadow-sm"
                >
                  <span className="text-4xl">{course.flag}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{course.name}</p>
                    <p className="mt-1 text-sm text-slate-500">{course.level}</p>
                  </div>
                  <span className="text-lg text-[#4776B8]">→</span>
                </a>
              ))}
            </div>

            <div className="mt-6 rounded-xl bg-[#19345C] p-6 text-white">
              <p className="text-xs font-medium tracking-widest text-blue-200">
                OUR PHILOSOPHY
              </p>
              <p className="mt-3 text-xl font-semibold">
                Connect. Learn. Speak.
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Học mỗi ngày, tiến bộ từng bước.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="courses" className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-widest text-[#4776B8]">
            OUR LANGUAGES
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Chọn ngôn ngữ bạn muốn chinh phục
          </h2>
          <p className="mt-5 leading-8 text-slate-600">
            Bắt đầu với tiếng Anh và tiếng Trung. LINKGUU sẽ tiếp tục mở rộng
            thêm nhiều ngôn ngữ trong tương lai.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {courses.map((course) => (
            <article
              key={course.id}
              id={course.id}
              className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-[#4776B8] hover:shadow-lg sm:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="text-5xl">{course.flag}</span>
                <span className="rounded-lg bg-[#EDF3FA] px-4 py-2 text-sm font-semibold text-[#315A91]">
                  {course.level}
                </span>
              </div>

              <h3 className="mt-8 text-2xl font-semibold">{course.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{course.subtitle}</p>
              <p className="mt-5 leading-7 text-slate-600">
                {course.description}
              </p>

              <a
                href="/register"
                className="mt-8 inline-flex rounded-lg bg-[#19345C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#294D7B]"
              >
                Khám phá khóa học →
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="border-y border-slate-200 bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-widest text-[#4776B8]">
              LEARNING FEATURES
            </p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Phát triển bốn kỹ năng ngôn ngữ
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              Xây dựng nền tảng vững chắc thông qua quá trình học và thực hành.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(([icon, title, description]) => (
              <div key={title} className="rounded-xl border border-slate-200 bg-[#F7F8FA] p-7">
                <span className="text-3xl">{icon}</span>
                <h3 className="mt-6 text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm font-medium text-[#4776B8]">
                  {title === "Listening" ? "Luyện nghe" :
                   title === "Speaking" ? "Luyện nói" :
                   title === "Reading" ? "Luyện đọc" : "Luyện viết"}
                </p>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start gap-5 rounded-2xl bg-[#EDF3FA] p-8 sm:flex-row sm:items-center">
            <span className="text-4xl">🤖</span>
            <div className="flex-1">
              <h3 className="text-xl font-semibold">AI hỗ trợ học tập</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Định hướng học tập và hỗ trợ luyện tập thông minh trong các
                giai đoạn phát triển tiếp theo.
              </p>
            </div>
            <span className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-600">
              SẮP RA MẮT
            </span>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-4xl px-6 py-24 text-center">
        <p className="text-sm font-semibold tracking-widest text-[#4776B8]">
          ABOUT LINKGUU
        </p>
        <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">
          Connect. Learn. Speak.
        </h2>
        <p className="mt-6 text-lg leading-9 text-slate-600">
          LINKGUU hướng đến xây dựng một nền tảng học ngoại ngữ đa ngôn ngữ,
          nơi người học có thể tiếp cận kiến thức, rèn luyện kỹ năng và mở rộng
          cơ hội kết nối với thế giới.
        </p>
        <a
          href="/register"
          className="mt-9 inline-flex rounded-lg bg-[#19345C] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#294D7B]"
        >
          Bắt đầu học →
        </a>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#19345C] text-white">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <a href="#home" className="text-2xl font-semibold">
                LINKGUU
              </a>
              <p className="mt-4 max-w-xs text-sm leading-7 text-slate-300">
                Nền tảng học ngoại ngữ kết nối tri thức và mở rộng cơ hội.
              </p>
            </div>

            <div>
              <h3 className="font-semibold">Khám phá</h3>
              <div className="mt-4 space-y-3 text-sm text-slate-300">
                <p><a href="#courses" className="hover:text-white">Khóa học</a></p>
                <p><a href="#features" className="hover:text-white">Tính năng</a></p>
                <p><a href="#about" className="hover:text-white">Giới thiệu</a></p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold">Tài khoản</h3>
              <div className="mt-4 space-y-3 text-sm text-slate-300">
                <p><a href="/login" className="hover:text-white">Đăng nhập</a></p>
                <p><a href="/register" className="hover:text-white">Đăng ký</a></p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/20 pt-6 text-xs text-slate-300">
            © 2026 LINKGUU. Connect. Learn. Speak.
          </div>
        </div>
      </footer>
    </main>
  );
}
