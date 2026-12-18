import { useCallback, useEffect, useState } from 'react'
import { Star } from 'lucide-react'
import { countries } from '../../data/countries.js'
import { card, primaryButton, secondaryButton } from '../ui.jsx'

const modes = { country: 'Guess the Country', flag: 'Guess the Flag', capital: 'Guess the Capital' }
const levels = {
  asia: { label: 'Asia', seconds: 20, continent: 'Asia' },
  europe: { label: 'Europe', seconds: 17, continent: 'Europe' },
  world: { label: 'World Mix', seconds: 8 },
}
const shuffle = (list) => {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
const multiplier = (streak) => Math.min(2, 1 + 0.25 * Math.max(0, streak - 1))

function buildRound(levelId) {
  const { continent } = levels[levelId]
  const pool = countries.filter((c) => !continent || c.continent === continent)
  return shuffle(pool)
    .slice(0, 5)
    .map((answer) => {
      // Wrong answers come from the same continent, as in the game.
      const others = shuffle(countries.filter((c) => c.continent === answer.continent && c.code !== answer.code)).slice(0, 3)
      return { answer, options: shuffle([answer, ...others]) }
    })
}

export default function QuizDemo() {
  const [mode, setMode] = useState('country')
  const [levelId, setLevelId] = useState('asia')
  const [timed, setTimed] = useState(true)
  const [game, setGame] = useState(null)
  const [timeLeft, setTimeLeft] = useState(0)
  const seconds = levels[levelId].seconds

  const start = () => {
    setGame({ round: buildRound(levelId), index: 0, score: 0, streak: 0, correct: 0, picked: undefined, points: 0 })
    setTimeLeft(seconds)
  }

  const question = game?.round[game.index]
  const answered = game && game.picked !== undefined
  const playing = question && !answered

  const answer = useCallback(
    (code, left) => {
      setGame((g) => {
        if (!g || g.picked !== undefined) return g
        const right = code === g.round[g.index].answer.code
        const streak = right ? g.streak + 1 : 0
        const bonus = timed ? Math.round(100 * (left / seconds)) : 0
        const points = right ? Math.round((100 + bonus) * multiplier(streak)) : 0
        return { ...g, picked: code, streak, points, score: g.score + points, correct: g.correct + (right ? 1 : 0) }
      })
    },
    [seconds, timed],
  )

  useEffect(() => {
    if (!playing || !timed) return
    const end = Date.now() + seconds * 1000
    const timer = setInterval(() => {
      const left = Math.max(0, (end - Date.now()) / 1000)
      setTimeLeft(left)
      if (left === 0) answer(null, 0)
    }, 100)
    return () => clearInterval(timer)
  }, [playing, timed, seconds, game?.index, answer])

  const next = () => {
    setTimeLeft(seconds)
    setGame((g) => ({ ...g, index: g.index + 1, picked: undefined }))
  }

  const onKeyDown = (e) => {
    const option = playing && question.options[Number(e.key) - 1]
    if (option) answer(option.code, timeLeft)
  }

  if (!game || !question) {
    const stars = game ? (game.correct >= 4.5 ? 3 : game.correct >= 3.5 ? 2 : game.correct >= 2.5 ? 1 : 0) : 0
    return (
      <div className={`${card} p-6`}>
        {game && (
          <div role="status" className="mb-6 text-center">
            <p className="font-display text-2xl font-bold text-heading">{stars ? 'Stage Complete!' : 'Stage Failed'}</p>
            <p className="mt-3 flex justify-center gap-2" aria-label={`${stars} of 3 stars`} role="img">
              {[0, 1, 2].map((i) => (
                <Star key={i} className={`size-9 ${i < stars ? 'pop-in fill-heading text-heading' : 'text-control'}`} style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </p>
            <p className="mt-3 text-muted">
              Score {game.score}. {game.correct} of 5 correct.
            </p>
          </div>
        )}
        {[
          ['Mode', mode, setMode, Object.entries(modes)],
          ['Level', levelId, setLevelId, Object.entries(levels).map(([id, l]) => [id, `${l.label} (${l.seconds}s)`])],
        ].map(([legend, value, set, options]) => (
          <fieldset key={legend} className="mb-4">
            <legend className="mb-2 font-semibold">{legend}</legend>
            <div className="flex flex-wrap gap-2">
              {options.map(([id, label]) => (
                <label key={id} className="press flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-control px-3 has-checked:border-saber">
                  <input type="radio" name={legend} checked={value === id} onChange={() => set(id)} />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <label className="mb-5 flex min-h-11 items-center gap-2">
          <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} />
          Use the timer (turn off to answer at your own pace)
        </label>
        <button type="button" onClick={start} className={primaryButton}>
          {game ? 'Play again' : 'Start round'}
        </button>
      </div>
    )
  }

  const { answer: target, options } = question
  const last = game.index === game.round.length - 1

  return (
    <div className={`${card} p-6`} onKeyDown={onKeyDown}>
      <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold">
        <span>Question {game.index + 1} of 5</span>
        <span>
          Score {game.score} · Streak {game.streak} ×{multiplier(game.streak)}
        </span>
      </div>
      {timed && (
        <div role="timer" aria-label={`${Math.ceil(timeLeft)} seconds left`} className="mt-3 h-3 rounded-full bg-border">
          <div className="h-full rounded-full bg-saber" style={{ width: `${(timeLeft / seconds) * 100}%` }} />
        </div>
      )}

      <div className="my-6 flex min-h-32 flex-col items-center justify-center gap-3 text-center">
        {mode === 'country' ? (
          <img src={`/flags/${target.code}.webp`} alt="The flag to identify" className="h-28 w-auto border border-border" />
        ) : (
          <p className="font-display text-2xl font-bold text-heading">{target.name}</p>
        )}
        <p className="text-muted">{{ country: 'Which country has this flag?', flag: 'Pick its flag.', capital: 'What is its capital?' }[mode]}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option, i) => {
          const isRight = answered && option.code === target.code
          const isWrong = answered && option.code === game.picked && !isRight
          return (
            <button
              key={`${game.index}-${option.code}`}
              type="button"
              aria-disabled={answered}
              onClick={() => answer(option.code, timeLeft)}
              className={`press flex min-h-14 items-center justify-center gap-3 rounded-xl border-2 px-3 py-2 font-semibold ${isRight ? 'pop-in border-green-500' : isWrong ? 'shake border-red-500' : 'border-control hover:border-saber'}`}
            >
              <span className="text-muted">{i + 1}</span>
              {mode === 'flag' ? (
                <img src={`/flags/${option.code}.webp`} alt={answered ? `Flag of ${option.name}` : `Flag option ${i + 1}`} className="h-16 w-auto border border-border" />
              ) : (
                <span>{mode === 'country' ? option.name : option.capital}</span>
              )}
              {isRight && <span>✓<span className="sr-only"> correct answer</span></span>}
              {isWrong && <span>✗<span className="sr-only"> your answer, wrong</span></span>}
            </button>
          )
        })}
      </div>

      <p role="status" className="mt-4 min-h-6 text-center font-semibold">
        {answered && (game.points ? `Correct! +${game.points}` : `${game.picked === null ? 'Time’s up.' : 'Not quite.'} It was ${mode === 'capital' ? target.capital : target.name}.`)}
      </p>
      <div className="mt-3 flex justify-center gap-3">
        {answered && (
          <button type="button" autoFocus onClick={last ? () => setGame((g) => ({ ...g, index: g.index + 1 })) : next} className={primaryButton}>
            {last ? 'See result' : 'Next question'}
          </button>
        )}
        <button type="button" onClick={() => setGame(null)} className={secondaryButton}>
          Quit
        </button>
      </div>
      <p className="mt-4 text-center text-sm text-muted">Keys 1–4 answer while the quiz has focus.</p>
    </div>
  )
}
