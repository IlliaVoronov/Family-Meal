import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import familyDinnerImage from './assets/imgs/pablo-merchan-montes-wYOPqmtDD0w-unsplash.jpg'
import CardsGamePage from './pages/CardsGamePage'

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
    <div className="bg-white text-black antialiased">
      <div
        id="top"
        className="mx-auto min-h-screen w-full max-w-[1200px] border-x border-black"
      >
        <header className="flex min-h-16 items-center justify-between border-b border-black px-5 md:px-9">
          <a
            href="#top"
            className="border border-black px-4 py-2 text-sm font-semibold uppercase tracking-wide"
          >
            Logo
          </a>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-4 text-sm md:gap-8"
          >
            <a href="#about" className="underline underline-offset-4">
              About
            </a>
            <a href="#steps" className="underline underline-offset-4">
              How it works
            </a>
            <Link to="/cards" className="border border-black px-3 py-2">
              Start now
            </Link>
          </nav>
        </header>

        <main>
          <section className="grid min-h-[360px] grid-cols-1 border-b border-black md:grid-cols-[38%_62%]">
            <div className="flex flex-col justify-center border-b border-black p-7 md:border-b-0 md:border-r md:p-10">
              <p className="mb-3 text-xs uppercase tracking-widest">
                Family conversation cards
              </p>
              <h1 className="max-w-sm text-3xl font-semibold leading-tight md:text-4xl">
                Put real conversation back on the table.
              </h1>
              <p className="mt-5 max-w-md leading-7">
                Simple prompt cards for family dinners with kids ages 9-15. Pick
                one card and let everyone answer.
              </p>
              <Link
                to="/cards"
                className="mt-7 w-fit border border-black px-5 py-3 font-medium"
              >
                Try a card now
              </Link>
            </div>

            <div className="p-7 md:p-10">
              <div className="h-full min-h-[260px] overflow-hidden border-2 border-black">
                <img
                  src={familyDinnerImage}
                  alt="Family gathered around a dinner table"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </section>

          <section
            id="about"
            className="flex min-h-[300px] flex-col items-center justify-center border-b border-black px-6 py-14 text-center"
          >
            <p className="mb-3 text-xs uppercase tracking-widest">The idea</p>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight md:text-4xl">
              One deck of cards for families with kids ages 9-15.
            </h2>
            <p className="mt-5 max-w-2xl leading-7">
              Turn one card each dinner to make conversations easier, more
              playful, and more meaningful.
            </p>
            <a
              id="action"
              href="#steps"
              className="mt-7 border border-black px-5 py-3 font-medium"
            >
              How it works
            </a>
          </section>

          <section id="steps" className="p-5 md:p-8">
            <h2 className="sr-only">How it works</h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-7">
              <article className="relative min-h-[250px] border-2 border-black p-6">
                <span className="absolute right-4 top-3 text-3xl font-light">
                  1
                </span>
                <div className="flex h-full flex-col justify-end">
                  <p className="text-xs uppercase tracking-widest">Step one</p>
                  <h3 className="mt-2 text-2xl font-semibold">Pick a card</h3>
                  <p className="mt-3 leading-6">
                    Choose one prompt from the deck.
                  </p>
                </div>
              </article>

              <article className="relative min-h-[250px] border-2 border-black p-6">
                <span className="absolute right-4 top-3 text-3xl font-light">
                  2
                </span>
                <div className="flex h-full flex-col justify-end">
                  <p className="text-xs uppercase tracking-widest">Step two</p>
                  <h3 className="mt-2 text-2xl font-semibold">
                    Everyone talks
                  </h3>
                  <p className="mt-3 leading-6">
                    Take turns answering the question.
                  </p>
                </div>
              </article>

              <article className="relative min-h-[250px] border-2 border-black p-6">
                <span className="absolute right-4 top-3 text-3xl font-light">
                  3
                </span>
                <div className="flex h-full flex-col justify-end">
                  <p className="text-xs uppercase tracking-widest">Step three</p>
                  <h3 className="mt-2 text-2xl font-semibold">Connect</h3>
                  <p className="mt-3 leading-6">
                    Keep the conversation going naturally.
                  </p>
                </div>
              </article>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
