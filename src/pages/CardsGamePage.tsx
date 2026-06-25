import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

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
    <main className="mx-auto min-h-screen w-full max-w-7xl border-x border-black bg-white px-4 py-8 text-black sm:px-6 lg:px-10">
      <header className="border-b border-black pb-6">
        <div className="flex items-start justify-between gap-4">
          <h1 className="mx-auto max-w-3xl text-center text-xl font-semibold leading-snug sm:text-2xl">
            Press on the card to turn it around and do the task
          </h1>
          <Link
            to="/"
            className="shrink-0 border border-black px-4 py-2 text-sm font-medium"
          >
            Back home
          </Link>
        </div>
      </header>

      <section aria-label="Card deck" className="pt-8">
        <div className="mx-auto flex max-w-[860px] flex-col gap-5 md:flex-row md:items-center md:justify-center md:gap-10">
          <div className="w-full md:w-[420px]">
            <div ref={stageRef} className="deck-stage" aria-live="polite">
              <div className="deck-card card-behind" aria-hidden="true">
                <div className="flex h-full flex-col items-center justify-center border-2 border-black bg-white p-8 text-center">
                  <span className="mb-4 text-xs uppercase tracking-widest">
                    Front of card
                  </span>
                  <strong className="text-2xl font-semibold leading-snug sm:text-3xl">
                    {behind.prompt}
                  </strong>
                  <span className="mt-8 text-sm">Tap to reveal the task</span>
                </div>
              </div>

              <button
                type="button"
                aria-label="Flip current card"
                aria-pressed={isFlipped}
                className={[
                  'deck-card',
                  'card-top',
                  'block bg-white text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4',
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

                  beginGesture(event.pointerId, event.clientX, event.clientY)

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
                      event.currentTarget.releasePointerCapture(event.pointerId)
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
                    pointerStateRef.current.activePointerId === event.pointerId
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
                  <span className="card-face border-2 border-black bg-white p-8 text-center">
                    <span className="mb-4 text-xs uppercase tracking-widest">
                      Front of card
                    </span>
                    <strong className="text-2xl font-semibold leading-snug sm:text-3xl">
                      {current.prompt}
                    </strong>
                    <span className="mt-8 text-sm">Tap to reveal the task</span>
                  </span>

                  <span className="card-face card-back border-2 border-black bg-white p-8 text-center">
                    <span className="mb-4 text-xs uppercase tracking-widest">
                      Task
                    </span>
                    <strong className="text-2xl font-semibold leading-snug sm:text-3xl">
                      {current.task}
                    </strong>
                    <span className="mt-8 text-sm">Tap to return</span>
                  </span>
                </span>
              </button>
            </div>
          </div>

          <div className="md:w-[320px] md:pt-6">
            <p className="text-center text-sm md:text-left" aria-hidden="true">
              Swipe left or right to change cards
            </p>

            <div
              className="mt-5 grid grid-cols-2 gap-4"
              aria-label="Card navigation"
            >
              <button
                type="button"
                className="border-2 border-black px-4 py-3 font-medium"
                onClick={() => swipeCard(1, 0, -1)}
              >
                Previous btn
              </button>
              <button
                type="button"
                className="border-2 border-black px-4 py-3 font-medium"
                onClick={() => swipeCard(-1, 0, 1)}
              >
                Next btn
              </button>
            </div>

            <div className="mt-5 border-t border-black pt-5">
              <button
                type="button"
                aria-expanded={instructionsOpen}
                aria-controls="instructions"
                className="flex w-full items-center justify-between border-2 border-black px-4 py-3 text-left font-medium"
                onClick={() => setInstructionsOpen((value) => !value)}
              >
                <span>Btn see instructions</span>
                <span
                  aria-hidden="true"
                  className="text-xl transition-transform"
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
                  className="border-x-2 border-b-2 border-black p-4"
                >
                  <p>
                    Tap a card to turn it over. Swipe it left for the next card
                    or right for the previous card. A turned card keeps its
                    visible side while it is being swiped away.
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default CardsGamePage
