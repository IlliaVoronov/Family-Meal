import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const fontImport = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=Quicksand:wght@400;500;600;700&display=swap');
`

const buttonMotionClass =
  'transition-[transform,box-shadow,background-color] duration-[180ms] ease-out hover:-translate-y-px'

const secondaryButtonClass = [
  'inline-flex items-center justify-center rounded-full border-2 border-[#342C2A] bg-[#F7D774] text-[#342C2A] cursor-pointer',
  'hover:shadow-[0_2px_0_#342C2A,0_12px_22px_rgba(52,44,42,0.16)]',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#342C2A]',
  buttonMotionClass,
].join(' ')

const primaryButtonClass = [
  'inline-flex items-center justify-center rounded-full border border-[#342C2A] bg-[linear-gradient(180deg,#F25F4C_0%,#C84338_100%)] text-white cursor-pointer',
  'hover:shadow-[0_2px_0_#342C2A,0_14px_26px_rgba(200,67,56,0.3),inset_0_1px_0_rgba(255,255,255,0.22)]',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#342C2A]',
  buttonMotionClass,
].join(' ')

type Card = {
  prompt: string
  task: string
}

const cards: Card[] = [
  {
    prompt: 'What made you smile today?',
    task: 'Let everyone answer without interrupting.',
  },
  {
    prompt: 'What is one thing you want to learn?',
    task: 'Share one small first step you could take.',
  },
  {
    prompt: 'What was the best part of your week?',
    task: 'Ask one follow-up question after each answer.',
  },
  {
    prompt: 'What is something kind someone did for you?',
    task: 'Tell that person why it mattered to you.',
  },
]

type PointerState = {
  activePointerId: number | null
  startX: number
  startY: number
  dragX: number
  dragY: number
  isDragging: boolean
  lastMoveX: number
  lastMoveTime: number
  velocityX: number
}

function wrapIndex(index: number) {
  return (index + cards.length) % cards.length
}

function DeckCardFace({
  label,
  title,
  footer,
  backFace = false,
}: {
  label: string
  title: string
  footer: string
  backFace?: boolean
}) {
  return (
    <span
      className={[
        'card-face border-2 border-black bg-white p-8 text-center',
        backFace ? 'card-back' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="flex h-full w-full flex-col items-center justify-center">
        <span className="mb-4 text-xs uppercase tracking-widest text-[#342C2A]">
          {label}
        </span>
        <strong className="text-2xl font-semibold leading-snug text-[#342C2A] sm:text-3xl">
          {title}
        </strong>
        <span className="mt-8 text-sm text-[#342C2A]">
          {footer}
        </span>
      </span>
    </span>
  )
}

function CardsGamePage() {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const timersRef = useRef<number[]>([])
  const pointerStateRef = useRef<PointerState>({
    activePointerId: null,
    startX: 0,
    startY: 0,
    dragX: 0,
    dragY: 0,
    isDragging: false,
    lastMoveX: 0,
    lastMoveTime: 0,
    velocityX: 0,
  })
  const suppressClickUntilRef = useRef(0)

  const [currentCard, setCurrentCard] = useState(0)
  const [previewDirection, setPreviewDirection] = useState<1 | -1>(1)
  const [isFlipped, setIsFlipped] = useState(false)
  const [instructionsOpen, setInstructionsOpen] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const [isResetting, setIsResetting] = useState(false)
  const [cardOpacity, setCardOpacity] = useState<number | undefined>(undefined)
  const [dragStyle, setDragStyle] = useState({
    x: 0,
    y: 0,
    rotation: 0,
  })

  useEffect(() => {
    return () => {
      for (const timer of timersRef.current) {
        window.clearTimeout(timer)
      }
    }
  }, [])

  const current = cards[currentCard]
  const behind = cards[wrapIndex(currentCard + previewDirection)]

  function queueTimeout(callback: () => void, delay: number) {
    const timer = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((id) => id !== timer)
      callback()
    }, delay)
    timersRef.current.push(timer)
  }

  function resetStackVisuals() {
    setDragStyle({ x: 0, y: 0, rotation: 0 })
  }

  function setCardPosition(x: number, y: number) {
    const rotation = Math.max(-12, Math.min(12, x / 24))

    setDragStyle({ x, y, rotation })
  }

  function finishCardChange(direction: 1 | -1) {
    setIsResetting(true)
    setCurrentCard((index) => wrapIndex(index + direction))
    setIsFlipped(false)
    setPreviewDirection(1)
    setIsExiting(false)
    setIsDragging(false)
    setIsAnimating(false)
    setCardOpacity(undefined)
    resetStackVisuals()
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsResetting(false)
      })
    })
  }

  function swipeCard(
    exitDirection: 1 | -1,
    startingY = 0,
    cardDirection: 1 | -1 = exitDirection,
  ) {
    if (isAnimating) return

    const stageWidth = stageRef.current?.clientWidth ?? 1
    const travel = Math.max(window.innerWidth, stageWidth * 1.7)
    const targetX = exitDirection === 1 ? -travel : travel
    const targetY = startingY + 24
    const targetRotation = exitDirection === 1 ? -16 : 16

    setIsAnimating(true)
    setPreviewDirection(cardDirection)
    setIsDragging(false)
    setIsExiting(true)

    requestAnimationFrame(() => {
      setDragStyle({ x: targetX, y: targetY, rotation: targetRotation })
      setCardOpacity(0.35)
    })

    queueTimeout(() => {
      finishCardChange(cardDirection)
    }, 300)
  }

  function snapCardBack() {
    setIsDragging(false)
    resetStackVisuals()
    queueTimeout(() => {
      setPreviewDirection(1)
    }, 280)
  }

  function beginGesture(pointerId: number, clientX: number, clientY: number) {
    pointerStateRef.current = {
      activePointerId: pointerId,
      startX: clientX,
      startY: clientY,
      dragX: 0,
      dragY: 0,
      isDragging: false,
      lastMoveX: clientX,
      lastMoveTime: performance.now(),
      velocityX: 0,
    }
  }

  function moveGesture(
    pointerId: number,
    clientX: number,
    clientY: number,
    event?: React.PointerEvent<HTMLButtonElement>,
  ) {
    const pointer = pointerStateRef.current
    if (pointer.activePointerId !== pointerId || isAnimating) return

    const x = clientX - pointer.startX
    const y = clientY - pointer.startY

    if (!pointer.isDragging) {
      const movedEnough = Math.hypot(x, y) > 8
      if (!movedEnough) return

      const isHorizontal = Math.abs(x) > Math.abs(y) * 0.8
      if (!isHorizontal) return

      pointer.isDragging = true
      setIsDragging(true)
    }

    if (event?.cancelable) event.preventDefault()

    pointer.dragX = x
    pointer.dragY = y * 0.22

    if (previewDirection !== 1) {
      setPreviewDirection(1)
    }

    const now = performance.now()
    const elapsed = Math.max(now - pointer.lastMoveTime, 1)
    pointer.velocityX = (clientX - pointer.lastMoveX) / elapsed
    pointer.lastMoveX = clientX
    pointer.lastMoveTime = now

    setCardPosition(pointer.dragX, pointer.dragY)
  }

  function finishGesture(pointerId: number, cancelled = false) {
    const pointer = pointerStateRef.current
    if (pointer.activePointerId !== pointerId) return

    pointer.activePointerId = null

    if (!pointer.isDragging) {
      if (!cancelled && !isAnimating) {
        setIsFlipped((value) => !value)
      }
      return
    }

    suppressClickUntilRef.current = performance.now() + 450
    pointer.isDragging = false

    const stageWidth = stageRef.current?.clientWidth ?? 1
    const threshold = Math.min(120, stageWidth * 0.25)
    const fastSwipe =
      Math.abs(pointer.velocityX) > 0.45 && Math.abs(pointer.dragX) > 28
    const shouldSwipe =
      !cancelled && (Math.abs(pointer.dragX) >= threshold || fastSwipe)

    if (shouldSwipe) {
      const exitDirection: 1 | -1 = pointer.dragX < 0 ? 1 : -1
      swipeCard(exitDirection, pointer.dragY, 1)
      return
    }

    snapCardBack()
  }

  return (
    <>
      <style>{fontImport}</style>
      <main className="min-h-screen md:bg-[radial-gradient(circle_at_top_left,rgba(247,215,116,0.55),transparent_28%),radial-gradient(circle_at_top_right,rgba(242,95,76,0.14),transparent_24%),linear-gradient(180deg,#FFF9EA_0%,#FFF4D6_100%)] text-[#342C2A] antialiased [font-family:'Quicksand',sans-serif] sm:px-6 lg:px-10">
        <div className="relative mx-auto min-h-[calc(100vh-3rem)] w-full max-w-[1200px] overflow-hidden rounded-[26px] border-2 border-[#342C2A] bg-[linear-gradient(180deg,rgba(255,249,234,0.98)_0%,rgba(255,244,214,0.98)_100%)] shadow-[0_18px_40px_rgba(52,44,42,0.14),0_0_0_8px_rgba(255,255,255,0.24)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-14 h-44 w-44 rounded-full bg-[rgba(247,215,116,0.34)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 bottom-20 h-40 w-40 rounded-full bg-[rgba(242,95,76,0.12)]"
          />

          <div className="relative z-[1]">
            <header className="border-b-2 border-[#342C2A] bg-[rgba(255,249,234,0.9)] px-5 py-5 md:px-8">
              <div className="flex  items-center gap-4 flex-row justify-between">
                <h1 className="max-w-3xl text-center text-xl font-semibold leading-snug text-[#342C2A] mdtext-3xl font-['Fraunces',serif]">
                  Press on the card to turn it around and do the task
                </h1>
                <Link
                  to="/"
                  className={`${secondaryButtonClass} shrink-0 px-5 py-2 text-sm font-semibold`}
                >
                  Back home
                </Link>
              </div>
            </header>

            <section aria-label="Card deck" className="px-4 py-8 sm:px-8">
              <div className="mx-auto flex max-w-[900px] flex-col items-center gap-6 md:flex-row md:items-center md:justify-center md:gap-8">
                <div className="w-full md:w-[420px]">
                  <div ref={stageRef} className="deck-stage" aria-live="polite">
                    <div className="deck-card card-behind" aria-hidden="true">
                      <DeckCardFace
                        label="Front of card"
                        title={behind.prompt}
                        footer="Tap to reveal the task"
                      />
                    </div>

                    <button
                      type="button"
                      aria-label="Flip current card"
                      aria-pressed={isFlipped}
                      className={[
                        'deck-card',
                        'card-top',
                        'block bg-white text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#342C2A] focus-visible:ring-offset-4',
                        isDragging ? 'is-dragging' : '',
                        isExiting ? 'is-exiting' : '',
                        isResetting ? 'is-resetting' : '',
                        isFlipped ? 'is-flipped' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      style={
                        {
                          '--drag-x': `${dragStyle.x}px`,
                          '--drag-y': `${dragStyle.y}px`,
                          '--drag-rotation': `${dragStyle.rotation}deg`,
                          opacity: cardOpacity,
                        } as React.CSSProperties
                      }
                      onPointerDown={(event) => {
                        if (isAnimating) return
                        if (event.pointerType === 'mouse' && event.button !== 0)
                          return

                        beginGesture(
                          event.pointerId,
                          event.clientX,
                          event.clientY,
                        )

                        try {
                          event.currentTarget.setPointerCapture(event.pointerId)
                        } catch {
                          // Older browsers may reject capture; dragging still works.
                        }
                      }}
                      onPointerMove={(event) => {
                        moveGesture(
                          event.pointerId,
                          event.clientX,
                          event.clientY,
                          event,
                        )
                      }}
                      onPointerUp={(event) => {
                        finishGesture(event.pointerId)
                        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                          try {
                            event.currentTarget.releasePointerCapture(
                              event.pointerId,
                            )
                          } catch {
                            // Ignore capture release failures.
                          }
                        }
                      }}
                      onPointerCancel={(event) => {
                        finishGesture(event.pointerId, true)
                      }}
                      onLostPointerCapture={(event) => {
                        if (
                          pointerStateRef.current.activePointerId ===
                          event.pointerId
                        ) {
                          finishGesture(event.pointerId, true)
                        }
                      }}
                      onClick={(event) => {
                        if (
                          performance.now() < suppressClickUntilRef.current ||
                          isAnimating
                        ) {
                          event.preventDefault()
                        }
                      }}
                    >
                      <span className="card-inner">
                        <DeckCardFace
                          label="Front of card"
                          title={current.prompt}
                          footer="Tap to reveal the task"
                        />
                        <DeckCardFace
                          label="Task"
                          title={current.task}
                          footer="Tap to return"
                          backFace
                        />
                      </span>
                    </button>
                  </div>
                </div>

                <div className="w-full md:w-[320px]">
                  <div className="rounded-[28px] border-2 border-[#342C2A] bg-[linear-gradient(180deg,rgba(255,249,234,0.95)_0%,rgba(255,244,214,0.96)_100%)] p-5 shadow-[8px_8px_0_rgba(52,44,42,0.08)]">
                    <p
                      className="inline-flex rounded-full border border-[rgba(52,44,42,0.12)] bg-[rgba(247,215,116,0.36)] px-3 py-1 text-sm font-semibold text-[#342C2A]"
                      aria-hidden="true"
                    >
                      Swipe left or right to change cards
                    </p>

                    <div
                      className="mt-5 grid grid-cols-2 gap-4"
                      aria-label="Card navigation"
                    >
                      <button
                        type="button"
                        className={`${secondaryButtonClass} px-4 py-3 font-semibold`}
                        onClick={() => swipeCard(1, 0, -1)}
                      >
                        Previous btn
                      </button>
                      <button
                        type="button"
                        className={`${primaryButtonClass} px-4 py-3 font-semibold`}
                        onClick={() => swipeCard(-1, 0, 1)}
                      >
                        Next btn
                      </button>
                    </div>

                    <div className="mt-5 border-t-2 border-[rgba(52,44,42,0.16)] pt-5">
                      <button
                        type="button"
                        aria-expanded={instructionsOpen}
                        aria-controls="instructions"
                        className="flex w-full items-center justify-between rounded-[22px] border-2 border-[#342C2A] bg-[rgba(255,255,255,0.72)] px-4 py-3 text-left font-semibold text-[#342C2A] shadow-[0_4px_12px_rgba(52,44,42,0.08)]"
                        onClick={() => setInstructionsOpen((value) => !value)}
                      >
                        <span>Btn see instructions</span>
                        <span
                          aria-hidden="true"
                          className="grid h-8 w-8 place-items-center rounded-full bg-[rgba(242,95,76,0.14)] text-lg transition-transform"
                          style={{
                            transform: instructionsOpen
                              ? 'rotate(180deg)'
                              : 'rotate(0deg)',
                          }}
                        >
                          ↓
                        </span>
                      </button>

                      {instructionsOpen ? (
                        <div
                          id="instructions"
                          className="mt-3 rounded-[22px] border-2 border-[#342C2A] bg-[rgba(255,255,255,0.72)] p-4 text-[rgba(52,44,42,0.88)] shadow-[0_4px_12px_rgba(52,44,42,0.06)]"
                        >
                          <p>
                            Tap a card to turn it over. Swipe it left for the
                            next card or right for the previous card. A turned
                            card keeps its visible side while it is being
                            swiped away.
                          </p>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  )
}

export default CardsGamePage
