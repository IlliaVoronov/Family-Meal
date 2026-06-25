import { Link, Route, Routes } from 'react-router-dom'
import familyDinnerImage from './assets/imgs/pablo-merchan-montes-wYOPqmtDD0w-unsplash.jpg'
import CardsGamePage from './pages/CardsGamePage'

const fontImport = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=Quicksand:wght@400;500;600;700&display=swap');
`

const hoverMotionClass =
  'transition-[transform,box-shadow,background-color] duration-[180ms] ease-out hover:-translate-y-px'

const sectionTitleClass =
  "max-w-3xl text-3xl font-semibold leading-tight md:text-5xl [font-family:'Fraunces',serif] text-[#342C2A]"

const copyClass = 'text-[1.05rem] leading-7 text-[rgba(52,44,42,0.88)]'

const primaryCtaClass = [
  "inline-flex items-center justify-center rounded-full border border-[#342C2A] bg-[linear-gradient(180deg,#F25F4C_0%,#C84338_100%)] font-bold text-white",
  "hover:shadow-[0_2px_0_#342C2A,0_14px_26px_rgba(200,67,56,0.32),inset_0_1px_0_rgba(255,255,255,0.22)]",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#342C2A]",
  hoverMotionClass,
].join(' ')

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/cards" element={<CardsGamePage />} />
    </Routes>
  )
}

function LandingPage() {
  return (
    <div
      className="
        min-h-screen
       md:bg-[#FFF4D6]
       text-[#342C2A]
       antialiased
       [font-family:'Quicksand',sans-serif]
       md:bg-[radial-gradient(circle_at_top_left,rgba(247,215,116,0.55),transparent_28%),radial-gradient(circle_at_top_right,rgba(242,95,76,0.14),transparent_24%),linear-gradient(180deg,#FFF9EA_0%,#FFF4D6_100%)]
      ">
      <style>{fontImport}</style>

      <div
        id="top"
        className="relative mx-auto min-h-screen w-full max-w-[1200px] overflow-hidden rounded-[22px] border-2 border-[#342C2A] bg-[linear-gradient(180deg,rgba(255,249,234,0.98)_0%,rgba(255,244,214,0.98)_100%)] shadow-[0_18px_40px_rgba(52,44,42,0.14),0_0_0_8px_rgba(255,255,255,0.28)] md:rounded-[28px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[70px] -top-[90px] h-[180px] w-[180px] rounded-full bg-[rgba(247,215,116,0.38)] md:h-[240px] md:w-[240px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[90px] bottom-[110px] h-[160px] w-[160px] rounded-full bg-[rgba(242,95,76,0.12)] md:h-[220px] md:w-[220px]"
        />

        <div className="relative z-[1]">
          <header className="flex min-h-16 items-center justify-between border-b-2 border-[#342C2A] bg-[rgba(255,249,234,0.9)] px-5 md:px-9">
            <a
              href="#top"
              className={`rounded-full border-2 border-[#342C2A] bg-[#F7D774] px-4 py-2 text-sm font-semibold uppercase tracking-wide text-[#342C2A] shadow-[4px_4px_0_rgba(52,44,42,0.18)] hover:shadow-[6px_6px_0_rgba(52,44,42,0.18)] ${hoverMotionClass}`}
            >
              Logo
            </a>

            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-4 text-sm md:gap-8"
            >
              <a
                href="#about"
                className="font-semibold text-[#342C2A] underline decoration-[rgba(52,44,42,0.45)] underline-offset-4 transition-transform duration-[180ms] ease-out hover:-translate-y-px"
              >
                About
              </a>
              <a
                href="#steps"
                className="font-semibold text-[#342C2A] underline decoration-[rgba(52,44,42,0.45)] underline-offset-4 transition-transform duration-[180ms] ease-out hover:-translate-y-px"
              >
                How it works
              </a>
              <Link
                to="/cards"
                className={`${primaryCtaClass} px-4 py-2 text-sm`}
              >
                Start now
              </Link>
            </nav>
          </header>

          <main>
            <section className="grid min-h-[360px] grid-cols-1 border-b-2 border-[#342C2A] md:grid-cols-[38%_62%]">
              <div className="order-2 flex flex-col items-center justify-center border-b-0 bg-[rgba(255,249,234,0.78)] p-7 text-center md:order-1 md:items-start md:border-r-2 md:border-[#342C2A] md:p-10 md:text-left">
                <h1 className="max-w-sm text-3xl font-semibold leading-tight text-[#342C2A] md:text-5xl [font-family:'Fraunces',serif]">
                  Put real conversation back on the table.
                </h1>
                <p className={`mt-5 max-w-md ${copyClass}`}>
                  Simple prompt cards for family dinners with kids ages 9-15.
                  Pick one card and let everyone answer.
                </p>
                <Link
                  to="/cards"
                  className={`${primaryCtaClass} mt-7 w-fit px-6 py-3`}
                >
                  Try a card now
                </Link>
              </div>

              <div className="order-1 p-7 md:order-2 md:p-10">
                <div className="relative mx-auto h-full min-h-[260px] max-w-md overflow-hidden rounded-[26px] border-2 border-[#342C2A] bg-[#FFF9EA] shadow-[10px_10px_0_rgba(242,95,76,0.16)] md:max-w-none md:rounded-[34px]">

                  <img
                    src={familyDinnerImage}
                    alt="Family gathered around a dinner table"
                    className="h-full w-full"
                  />
                </div>
              </div>
            </section>

            <section
              id="about"
              className="flex min-h-[300px] flex-col items-center justify-center border-b-2 border-[#342C2A] bg-[linear-gradient(180deg,rgba(255,249,234,0.78)_0%,rgba(255,244,214,0.95)_100%)] px-6 py-14 text-center"
            >
              <p className="mb-3 inline-flex rounded-full border-2 border-[rgba(52,44,42,0.14)] bg-[rgba(242,95,76,0.14)] px-[0.9rem] py-[0.45rem] text-xs uppercase tracking-widest">
                The idea
              </p>
              <h2 className={sectionTitleClass}>
                One deck of cards for families with kids ages 9-15.
              </h2>
              <p className={`mt-5 max-w-2xl ${copyClass}`}>
                Turn one card each dinner to make conversations easier, more
                playful, and more meaningful.
              </p>
              <a
                id="action"
                href="#steps"
                className={`mt-7 rounded-full border-2 border-[#342C2A] bg-[#F7D774] px-5 py-3 font-medium text-[#342C2A] shadow-[4px_4px_0_rgba(52,44,42,0.16)] hover:shadow-[6px_6px_0_rgba(52,44,42,0.16)] ${hoverMotionClass}`}
              >
                How it works
              </a>
            </section>

            <section
              id="steps"
              className="bg-[linear-gradient(180deg,rgba(255,249,234,0.55)_0%,rgba(255,244,214,0.8)_100%)] p-5 md:p-8"
            >
              <h2 className="sr-only">How it works</h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-7">
                <article className="relative min-h-[250px] overflow-hidden rounded-[26px] border-2 border-[#342C2A] bg-[linear-gradient(180deg,rgba(247,215,116,0.38)_0%,rgba(255,249,234,0.96)_54%)] p-6 shadow-[8px_8px_0_rgba(52,44,42,0.08)] before:pointer-events-none before:absolute before:inset-0 before:rounded-[26px] before:bg-[linear-gradient(180deg,rgba(255,255,255,0.24),transparent_34%)] before:content-['']">
                  <span className="absolute right-4 top-3 grid h-[54px] w-[54px] place-items-center rounded-full border-2 border-[#342C2A] bg-[#FFF9EA] text-3xl font-light text-[#342C2A] shadow-[3px_3px_0_rgba(52,44,42,0.12)] [font-family:'Fraunces',serif]">
                    1
                  </span>
                  <div className="relative z-[1] flex h-full flex-col justify-end">
                    <p className="text-xs uppercase tracking-[0.18em] text-[rgba(52,44,42,0.72)]">
                      Step one
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-[#342C2A] [font-family:'Fraunces',serif]">
                      Pick a card
                    </h3>
                    <p className="mt-3 leading-6 text-[rgba(52,44,42,0.88)]">
                      Choose one prompt from the deck.
                    </p>
                  </div>
                </article>

                <article className="relative min-h-[250px] overflow-hidden rounded-[26px] border-2 border-[#342C2A] bg-[linear-gradient(180deg,rgba(242,95,76,0.22)_0%,rgba(255,249,234,0.96)_54%)] p-6 shadow-[8px_8px_0_rgba(52,44,42,0.08)] before:pointer-events-none before:absolute before:inset-0 before:rounded-[26px] before:bg-[linear-gradient(180deg,rgba(255,255,255,0.24),transparent_34%)] before:content-['']">
                  <span className="absolute right-4 top-3 grid h-[54px] w-[54px] place-items-center rounded-full border-2 border-[#342C2A] bg-[#FFF9EA] text-3xl font-light text-[#342C2A] shadow-[3px_3px_0_rgba(52,44,42,0.12)] [font-family:'Fraunces',serif]">
                    2
                  </span>
                  <div className="relative z-[1] flex h-full flex-col justify-end">
                    <p className="text-xs uppercase tracking-[0.18em] text-[rgba(52,44,42,0.72)]">
                      Step two
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-[#342C2A] [font-family:'Fraunces',serif]">
                      Everyone talks
                    </h3>
                    <p className="mt-3 leading-6 text-[rgba(52,44,42,0.88)]">
                      Take turns answering the question.
                    </p>
                  </div>
                </article>

                <article className="relative min-h-[250px] overflow-hidden rounded-[26px] border-2 border-[#342C2A] bg-[linear-gradient(180deg,rgba(255,244,214,1)_0%,rgba(255,249,234,0.96)_56%)] p-6 shadow-[8px_8px_0_rgba(52,44,42,0.08)] before:pointer-events-none before:absolute before:inset-0 before:rounded-[26px] before:bg-[linear-gradient(180deg,rgba(255,255,255,0.24),transparent_34%)] before:content-['']">
                  <span className="absolute right-4 top-3 grid h-[54px] w-[54px] place-items-center rounded-full border-2 border-[#342C2A] bg-[#FFF9EA] text-3xl font-light text-[#342C2A] shadow-[3px_3px_0_rgba(52,44,42,0.12)] [font-family:'Fraunces',serif]">
                    3
                  </span>
                  <div className="relative z-[1] flex h-full flex-col justify-end">
                    <p className="text-xs uppercase tracking-[0.18em] text-[rgba(52,44,42,0.72)]">
                      Step three
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-[#342C2A] [font-family:'Fraunces',serif]">
                      Connect
                    </h3>
                    <p className="mt-3 leading-6 text-[rgba(52,44,42,0.88)]">
                      Keep the conversation going naturally.
                    </p>
                  </div>
                </article>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
