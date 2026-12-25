import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { CopyText } from "../components/LangText"
import { api } from "../lib/api"
import { useAccount } from "../lib/account"
import { copy, type Pair } from "../lib/copy"

type Card = { id: string; order: number; minutes: number; title: Pair; goal: Pair }

export function LearnHomePage() {
  const { user, ready } = useAccount()
  const [lessons, setLessons] = useState<Card[]>([])
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!user?.learnAccess) return
    void api("/api/learn/lessons").then((result) => {
      if (!result.ok) {
        setError(true)
        return
      }
      setLessons(Array.isArray(result.data.lessons) ? (result.data.lessons as Card[]) : [])
    })
  }, [user])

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
      {error && (
        <p className="form-error">
          <CopyText pair={copy.learnLoadError} />
        </p>
      )}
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
