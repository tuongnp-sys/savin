import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { CopyText } from "../components/LangText"
import { api } from "../lib/api"
import { useAccount } from "../lib/account"
import { copy, type Pair } from "../lib/copy"

type Lesson = {
  id: string
  order: number
  minutes: number
  title: Pair
  goal: Pair
  sections: {
    heading: Pair
    body: Pair
    code?: { file: string; excerpt: string }
    diagram?: { caption: Pair; steps: Pair[] }
    facts?: { name: Pair; use: Pair; why: Pair }[]
  }[]
  practice: Pair[]
}

type Card = { id: string; order: number; title: Pair }

export function LearnLessonPage() {
  const { lessonId } = useParams()
  const { user, ready } = useAccount()
  const [lesson, setLesson] = useState<Lesson | null>(null)
  const [cards, setCards] = useState<Card[]>([])
  const [mission, setMission] = useState<{ order: number; title: Pair } | null>(null)
  const [loop, setLoop] = useState<{ order: number; title: Pair } | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!user?.learnAccess || !lessonId) return
    void Promise.all([api(`/api/learn/lesson?id=${encodeURIComponent(lessonId)}`), api("/api/learn/lessons")]).then(
      ([one, list]) => {
        if (!one.ok || !list.ok) {
          setError(true)
          return
        }
        setLesson((one.data.lesson as Lesson | undefined) ?? null)
        setCards(Array.isArray(list.data.lessons) ? (list.data.lessons as Card[]) : [])
        const nextMission = one.data.mission as { order?: number; title?: Pair } | null | undefined
        setMission(nextMission && nextMission.order && nextMission.title ? { order: nextMission.order, title: nextMission.title } : null)
        const nextLoop = one.data.loop as { order?: number; title?: Pair } | null | undefined
        setLoop(nextLoop && nextLoop.order && nextLoop.title ? { order: nextLoop.order, title: nextLoop.title } : null)
      },
    )
  }, [user, lessonId])

  if (!ready) return <div className="page" />
  if (!user?.learnAccess) {
    return (
      <div className="page sheet auth-sheet">
        <h1>
          <CopyText pair={copy.learnTitle} stack />
        </h1>
        <p>
          <CopyText pair={user ? copy.learnClosed : copy.learnNeedLogin} />
        </p>
        {!user && (
          <Link to={`/dang-nhap?next=/hoc/${lessonId ?? ""}`}>
            <CopyText pair={copy.login} />
          </Link>
        )}
      </div>
    )
  }

  const index = cards.findIndex((item) => item.id === lessonId)
  const prev = index > 0 ? cards[index - 1] : null
  const next = index >= 0 && index < cards.length - 1 ? cards[index + 1] : null

  return (
    <div className="page learn-page">
      <p>
        <Link to="/hoc">
          <CopyText pair={copy.learnBack} />
        </Link>
      </p>
      {error && (
        <p className="form-error">
          <CopyText pair={copy.learnLoadError} />
        </p>
      )}
      {lesson && (
        <>
          <p className="kicker">
            {lesson.order} · {lesson.minutes} <CopyText pair={copy.learnMinutes} />
            {mission ? (
              <>
                {" · "}
                <CopyText pair={copy.learnMission} /> {mission.order}
              </>
            ) : null}
            {loop ? (
              <>
                {" · "}
                <CopyText pair={copy.learnLoop} /> {loop.order}
              </>
            ) : null}
          </p>
          {mission && (
            <p>
              <CopyText pair={mission.title} stack />
            </p>
          )}
          {loop && (
            <p>
              <CopyText pair={loop.title} stack />
            </p>
          )}
          <h1>
            <CopyText pair={lesson.title} stack />
          </h1>
          <p>
            <CopyText pair={lesson.goal} stack />
          </p>
          {lesson.sections.map((section) => (
            <section key={section.heading.vi} className="learn-section">
              <h2>
                <CopyText pair={section.heading} stack />
              </h2>
              <p>
                <CopyText pair={section.body} stack />
              </p>
              {section.facts && section.facts.length > 0 && (
                <div className="table-wrap learn-facts">
                  <table>
                    <thead>
                      <tr>
                        <th><CopyText pair={copy.learnFactName} /></th>
                        <th><CopyText pair={copy.learnFactUse} /></th>
                        <th><CopyText pair={copy.learnFactWhy} /></th>
                      </tr>
                    </thead>
                    <tbody>
                      {section.facts.map((row) => (
                        <tr key={row.name.vi}>
                          <td><CopyText pair={row.name} stack /></td>
                          <td><CopyText pair={row.use} stack /></td>
                          <td><CopyText pair={row.why} stack /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.diagram && section.diagram.steps.length > 0 && (
                <figure className="learn-flow">
                  <figcaption>
                    <CopyText pair={section.diagram.caption} stack />
                  </figcaption>
                  <ol>
                    {section.diagram.steps.map((step, index) => (
                      <li key={`${section.heading.vi}-${index}`}>
                        <CopyText pair={step} stack />
                      </li>
                    ))}
                  </ol>
                </figure>
              )}
              {section.code && (
                <figure className="learn-code">
                  <figcaption>{section.code.file}</figcaption>
                  <pre>{section.code.excerpt}</pre>
                </figure>
              )}
            </section>
          ))}
          <section className="learn-section">
            <h2>
              <CopyText pair={copy.learnPractice} stack />
            </h2>
            <ul>
              {lesson.practice.map((item) => (
                <li key={item.vi}>
                  <CopyText pair={item} stack />
                </li>
              ))}
            </ul>
          </section>
          <div className="actions">
            {prev && (
              <Link className="button" to={`/hoc/${prev.id}`}>
                <CopyText pair={copy.learnPrev} />
              </Link>
            )}
            {next && (
              <Link className="button" to={`/hoc/${next.id}`}>
                <CopyText pair={copy.learnNext} />
              </Link>
            )}
          </div>
        </>
      )}
    </div>
  )
}
