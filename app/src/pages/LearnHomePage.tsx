import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { CopyText } from "../components/LangText"
import { api } from "../lib/api"
import { useAccount } from "../lib/account"
import { copy, type Pair } from "../lib/copy"

type Card = { id: string; order: number; minutes: number; title: Pair; goal: Pair }
type GuideLink = { to: string; label: Pair }
type Mission = {
  id: string
  order: number
  title: Pair
  doFirst: Pair
  lessonIds: string[]
  doneWhen: Pair[]
  spark: Pair
}
type Session = {
  id: string
  order: number
  title: Pair
  doFirst: Pair
  read: Pair
  lessonIds: string[]
  output: Pair
}
type Guide = {
  intent: Pair
  rules: Pair[]
  rhythm: Pair[]
  missions: Mission[]
  sessions: Session[]
  finish: Pair[]
  links: GuideLink[]
}

const PROGRESS_KEY = "savin.learnGuide"

function readDone() {
  try {
    const parsed = JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? "{}") as { done?: unknown }
    return Array.isArray(parsed.done) ? parsed.done.filter((item): item is string => typeof item === "string") : []
  } catch {
    return []
  }
}

function writeDone(done: string[]) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify({ done }))
}

export function LearnHomePage() {
  const { user, ready } = useAccount()
  const [lessons, setLessons] = useState<Card[]>([])
  const [guide, setGuide] = useState<Guide | null>(null)
  const [done, setDone] = useState<string[]>([])
  const [error, setError] = useState(false)

  useEffect(() => {
    setDone(readDone())
  }, [])

  useEffect(() => {
    if (!user?.learnAccess) return
    void api("/api/learn/lessons").then((result) => {
      if (!result.ok) {
        setError(true)
        return
      }
      setLessons(Array.isArray(result.data.lessons) ? (result.data.lessons as Card[]) : [])
      setGuide((result.data.guide as Guide | undefined) ?? null)
    })
  }, [user])

  const byId = useMemo(() => new Map(lessons.map((lesson) => [lesson.id, lesson])), [lessons])

  function toggle(id: string) {
    setDone((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
      writeDone(next)
      return next
    })
  }

  if (!ready) return <div className="page" />
  if (!user) {
    return (
      <div className="page sheet auth-sheet">
        <h1>
          <CopyText pair={copy.learnTitle} stack />
        </h1>
        <p>
          <CopyText pair={copy.learnNeedLogin} />
        </p>
        <Link to="/dang-nhap?next=/hoc">
          <CopyText pair={copy.login} />
        </Link>
      </div>
    )
  }
  if (!user.learnAccess) {
    return (
      <div className="page sheet auth-sheet">
        <h1>
          <CopyText pair={copy.learnTitle} stack />
        </h1>
        <p>
          <CopyText pair={copy.learnClosed} />
        </p>
      </div>
    )
  }

  return (
    <div className="page learn-page">
      <p className="kicker">
        <CopyText pair={copy.learnNav} />
      </p>
      <h1>
        <CopyText pair={copy.learnTitle} stack />
      </h1>
      <p>
        <CopyText pair={copy.learnLead} stack />
      </p>
      <p className="note">
        <CopyText pair={copy.disclaimer} stack />
      </p>
      {error && (
        <p className="form-error">
          <CopyText pair={copy.learnLoadError} />
        </p>
      )}
      {guide && (
        <div className="learn-guide">
          <section className="card">
            <p className="kicker">
              <CopyText pair={copy.learnGuide} />
            </p>
            <p>
              <CopyText pair={guide.intent} stack />
            </p>
            <div className="actions">
              {guide.links.map((link) => (
                <Link key={link.to} className="button" to={link.to}>
                  <CopyText pair={link.label} />
                </Link>
              ))}
            </div>
          </section>
          <section>
            <h2>
              <CopyText pair={copy.learnRules} stack />
            </h2>
            <ul>
              {guide.rules.map((rule) => (
                <li key={rule.vi}>
                  <CopyText pair={rule} stack />
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2>
              <CopyText pair={copy.learnRhythm} stack />
            </h2>
            <ol className="learn-rhythm">
              {guide.rhythm.map((step) => (
                <li key={step.vi}>
                  <CopyText pair={step} stack />
                </li>
              ))}
            </ol>
          </section>
          <section>
            <h2>
              <CopyText pair={copy.learnMissions} stack />
            </h2>
            <ol className="learn-list">
              {guide.missions.map((mission) => (
                <li key={mission.id} className="card learn-mission">
                  <p className="kicker">
                    <CopyText pair={copy.learnMission} /> {mission.order}
                  </p>
                  <h3>
                    <CopyText pair={mission.title} stack />
                  </h3>
                  <p>
                    <strong>
                      <CopyText pair={copy.learnDoFirst} />
                    </strong>
                    {": "}
                    <CopyText pair={mission.doFirst} stack />
                  </p>
                  <p>
                    <CopyText pair={mission.spark} stack />
                  </p>
                  <p>
                    <strong>
                      <CopyText pair={copy.learnDoneWhen} />
                    </strong>
                  </p>
                  <ul>
                    {mission.doneWhen.map((item) => (
                      <li key={item.vi}>
                        <CopyText pair={item} stack />
                      </li>
                    ))}
                  </ul>
                  <ul className="learn-mission-lessons">
                    {mission.lessonIds.map((id) => {
                      const lesson = byId.get(id)
                      return (
                        <li key={id}>
                          <Link to={`/hoc/${id}`}>
                            {lesson ? (
                              <>
                                {lesson.order} · <CopyText pair={lesson.title} />
                              </>
                            ) : (
                              id
                            )}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </li>
              ))}
            </ol>
          </section>
          <section>
            <h2>
              <CopyText pair={copy.learnSessions} stack />
            </h2>
            <p>
              <CopyText pair={copy.learnProgress} />: {done.filter((id) => guide.sessions.some((session) => session.id === id)).length}/
              {guide.sessions.length}
            </p>
            <ol className="learn-session-list">
              {guide.sessions.map((session) => {
                const marked = done.includes(session.id)
                return (
                  <li key={session.id} className={marked ? "learn-session is-done" : "learn-session"}>
                    <div className="learn-session-head">
                      <h3>
                        <CopyText pair={session.title} stack />
                      </h3>
                      <button type="button" className={marked ? "learn-check is-on" : "learn-check"} onClick={() => toggle(session.id)}>
                        <CopyText pair={marked ? copy.learnMarked : copy.learnMarkDone} />
                      </button>
                    </div>
                    <p>
                      <strong>
                        <CopyText pair={copy.learnDoFirst} />
                      </strong>
                      {": "}
                      <CopyText pair={session.doFirst} stack />
                    </p>
                    <p>
                      <strong>
                        <CopyText pair={copy.learnRead} />
                      </strong>
                      {": "}
                      <CopyText pair={session.read} />
                      {" · "}
                      {session.lessonIds.map((id, index) => (
                        <span key={id}>
                          {index > 0 ? ", " : ""}
                          <Link to={`/hoc/${id}`}>{byId.get(id)?.order ?? id}</Link>
                        </span>
                      ))}
                    </p>
                    <p>
                      <strong>
                        <CopyText pair={copy.learnOutput} />
                      </strong>
                      {": "}
                      <CopyText pair={session.output} stack />
                    </p>
                  </li>
                )
              })}
            </ol>
          </section>
          <section>
            <h2>
              <CopyText pair={copy.learnFinish} stack />
            </h2>
            <ul>
              {guide.finish.map((item) => (
                <li key={item.vi}>
                  <CopyText pair={item} stack />
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
      <h2>
        <CopyText pair={copy.learnCatalog} stack />
      </h2>
      <ol className="learn-list">
        {lessons.map((lesson) => (
          <li key={lesson.id} className="card">
            <p className="kicker">
              {lesson.order} · {lesson.minutes} <CopyText pair={copy.learnMinutes} />
            </p>
            <h2>
              <Link to={`/hoc/${lesson.id}`}>
                <CopyText pair={lesson.title} stack />
              </Link>
            </h2>
            <p>
              <CopyText pair={lesson.goal} stack />
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
