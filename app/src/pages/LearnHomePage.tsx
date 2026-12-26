import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { CopyText, pairText } from "../components/LangText"
import { api } from "../lib/api"
import { useAccount } from "../lib/account"
import { copy, type Pair } from "../lib/copy"
import { useLocale } from "../lib/locale"

type Card = { id: string; order: number; minutes: number; title: Pair; goal: Pair }
type GuideLink = { to: string; label: Pair }
type Path = "careful" | "fast" | "prompt"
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
type Loop = {
  id: string
  order: number
  title: Pair
  doFirst: Pair
  ask: Pair
  verify: Pair
  lessonIds: string[]
  doneWhen: Pair[]
  output: Pair
}
type Fast = {
  intent: Pair
  rules: Pair[]
  rhythm: Pair[]
  loops: Loop[]
  finish: Pair[]
}
type PromptStep = {
  id: string
  order: number
  title: Pair
  weak: Pair
  why: Pair
  prompt: Pair
  check: Pair
  lessonIds: string[]
}
type PromptPath = {
  intent: Pair
  rules: Pair[]
  rhythm: Pair[]
  frame: Pair[]
  qualityNotes: Pair[]
  teamGuide: Pair[]
  constitution: Pair
  weakExample: Pair
  strongExample: Pair
  steps: PromptStep[]
  master: Pair
  orchestrator: Pair
  repair: Pair
  audit: Pair
  finish: Pair[]
}
type Guide = {
  intent: Pair
  rules: Pair[]
  rhythm: Pair[]
  missions: Mission[]
  sessions: Session[]
  finish: Pair[]
  links: GuideLink[]
  fast: Fast
  prompt: PromptPath
}

const PROGRESS_KEY = "savin.learnGuide"

function readProgress(): { done: string[]; path: Path } {
  try {
    const parsed = JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? "{}") as { done?: unknown; path?: unknown }
    return {
      done: Array.isArray(parsed.done) ? parsed.done.filter((item): item is string => typeof item === "string") : [],
      path: parsed.path === "fast" ? "fast" : parsed.path === "prompt" ? "prompt" : "careful",
    }
  } catch {
    return { done: [], path: "careful" }
  }
}

function promptShown(pair: Pair, mode: "vi" | "en" | "bi") {
  if (mode === "bi") return `${pair.vi}\n\n---\n\n${pair.en}`
  return pairText(pair, mode)
}

function promptCopied(pair: Pair, mode: "vi" | "en" | "bi") {
  return mode === "en" ? pair.en : pair.vi
}

function fallbackCopy(text: string) {
  const area = document.createElement("textarea")
  area.value = text
  area.setAttribute("readonly", "")
  area.style.position = "fixed"
  area.style.left = "-9999px"
  document.body.appendChild(area)
  area.select()
  const ok = document.execCommand("copy")
  area.remove()
  return ok
}

function selectPrompt(button: EventTarget | null) {
  if (!(button instanceof HTMLElement)) return
  const pre = button.closest("figure")?.querySelector("pre")
  if (!pre) return
  const range = document.createRange()
  range.selectNodeContents(pre)
  const selection = window.getSelection()
  selection?.removeAllRanges()
  selection?.addRange(range)
}

function PromptBlock({
  caption,
  pair,
  copied,
  onCopy,
}: {
  caption: Pair
  pair: Pair
  copied: boolean
  onCopy: (button: HTMLButtonElement) => void
}) {
  const { mode } = useLocale()
  return (
    <figure className="learn-code learn-prompt">
      <figcaption>
        <CopyText pair={caption} />
        <button type="button" className="learn-prompt-copy" onClick={(event) => onCopy(event.currentTarget)}>
          <CopyText pair={copied ? copy.learnCopied : copy.learnCopy} />
        </button>
      </figcaption>
      <pre>{promptShown(pair, mode)}</pre>
    </figure>
  )
}

function writeProgress(done: string[], path: Path) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify({ done, path }))
}

export function LearnHomePage() {
  const { user, ready } = useAccount()
  const { mode } = useLocale()
  const [lessons, setLessons] = useState<Card[]>([])
  const [guide, setGuide] = useState<Guide | null>(null)
  const [done, setDone] = useState<string[]>([])
  const [path, setPath] = useState<Path>("careful")
  const [copied, setCopied] = useState("")
  const [error, setError] = useState(false)

  useEffect(() => {
    const saved = readProgress()
    setDone(saved.done)
    setPath(saved.path)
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

  function choose(next: Path) {
    setPath(next)
    writeProgress(done, next)
  }

  function toggle(id: string) {
    setDone((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
      writeProgress(next, path)
      return next
    })
  }

  function copyCommand(id: string, pair: Pair, button: HTMLButtonElement) {
    const text = promptCopied(pair, mode)
    const done = () => setCopied(id)
    if (fallbackCopy(text)) {
      done()
      return
    }
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(text).then(done, () => selectPrompt(button))
      return
    }
    selectPrompt(button)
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
              <CopyText pair={copy.learnPathPick} />
            </p>
            <div className="learn-path" role="group">
              <button type="button" className={path === "careful" ? "is-on" : ""} onClick={() => choose("careful")}>
                <CopyText pair={copy.learnPathCareful} />
              </button>
              <button type="button" className={path === "fast" ? "is-on" : ""} onClick={() => choose("fast")}>
                <CopyText pair={copy.learnPathFast} />
              </button>
              <button type="button" className={path === "prompt" ? "is-on" : ""} onClick={() => choose("prompt")}>
                <CopyText pair={copy.learnPathPrompt} />
              </button>
            </div>
          </section>
          <section className="card">
            <p className="kicker">
              <CopyText pair={path === "prompt" ? copy.learnPrompt : path === "fast" ? copy.learnFast : copy.learnGuide} />
            </p>
            <p>
              <CopyText pair={path === "prompt" ? guide.prompt.intent : path === "fast" ? guide.fast.intent : guide.intent} stack />
            </p>
            <div className="actions">
              {guide.links.map((link) => (
                <Link key={link.to} className="button" to={link.to}>
                  <CopyText pair={link.label} />
                </Link>
              ))}
            </div>
          </section>
          {path === "careful" ? (
            <>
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
            </>
          ) : path === "fast" ? (
            <>
              <section>
                <h2>
                  <CopyText pair={copy.learnFastRules} stack />
                </h2>
                <ul>
                  {guide.fast.rules.map((rule) => (
                    <li key={rule.vi}>
                      <CopyText pair={rule} stack />
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h2>
                  <CopyText pair={copy.learnFastRhythm} stack />
                </h2>
                <ol className="learn-rhythm">
                  {guide.fast.rhythm.map((step) => (
                    <li key={step.vi}>
                      <CopyText pair={step} stack />
                    </li>
                  ))}
                </ol>
              </section>
              <section>
                <h2>
                  <CopyText pair={copy.learnLoops} stack />
                </h2>
                <p>
                  <CopyText pair={copy.learnFastProgress} />: {done.filter((id) => guide.fast.loops.some((loop) => loop.id === id)).length}/
                  {guide.fast.loops.length}
                </p>
                <ol className="learn-session-list">
                  {guide.fast.loops.map((loop) => {
                    const marked = done.includes(loop.id)
                    return (
                      <li key={loop.id} className={marked ? "learn-session is-done" : "learn-session"}>
                        <div className="learn-session-head">
                          <h3>
                            <CopyText pair={loop.title} stack />
                          </h3>
                          <button type="button" className={marked ? "learn-check is-on" : "learn-check"} onClick={() => toggle(loop.id)}>
                            <CopyText pair={marked ? copy.learnMarked : copy.learnMarkDone} />
                          </button>
                        </div>
                        <p>
                          <strong>
                            <CopyText pair={copy.learnDoFirst} />
                          </strong>
                          {": "}
                          <CopyText pair={loop.doFirst} stack />
                        </p>
                        <p>
                          <strong>
                            <CopyText pair={copy.learnAskAi} />
                          </strong>
                          {": "}
                          <CopyText pair={loop.ask} stack />
                        </p>
                        <p>
                          <strong>
                            <CopyText pair={copy.learnVerify} />
                          </strong>
                          {": "}
                          <CopyText pair={loop.verify} stack />
                        </p>
                        <p>
                          <strong>
                            <CopyText pair={copy.learnDoneWhen} />
                          </strong>
                        </p>
                        <ul>
                          {loop.doneWhen.map((item) => (
                            <li key={item.vi}>
                              <CopyText pair={item} stack />
                            </li>
                          ))}
                        </ul>
                        <p>
                          <strong>
                            <CopyText pair={copy.learnLookup} />
                          </strong>
                          {": "}
                          {loop.lessonIds.map((id, index) => (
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
                          <CopyText pair={loop.output} stack />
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
                  {guide.fast.finish.map((item) => (
                    <li key={item.vi}>
                      <CopyText pair={item} stack />
                    </li>
                  ))}
                </ul>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2>
                  <CopyText pair={copy.learnPromptRules} stack />
                </h2>
                <ul>
                  {guide.prompt.rules.map((rule) => (
                    <li key={rule.vi}>
                      <CopyText pair={rule} stack />
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h2>
                  <CopyText pair={copy.learnPromptRhythm} stack />
                </h2>
                <ol className="learn-rhythm">
                  {guide.prompt.rhythm.map((step) => (
                    <li key={step.vi}>
                      <CopyText pair={step} stack />
                    </li>
                  ))}
                </ol>
              </section>
              <section>
                <h2>
                  <CopyText pair={copy.learnPromptFrame} stack />
                </h2>
                <ul>
                  {guide.prompt.frame.map((item) => (
                    <li key={item.vi}>
                      <CopyText pair={item} stack />
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h2>
                  <CopyText pair={copy.learnPromptQuality} stack />
                </h2>
                <ul>
                  {guide.prompt.qualityNotes.map((item) => (
                    <li key={item.vi}>
                      <CopyText pair={item} stack />
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h2>
                  <CopyText pair={copy.learnPromptTeam} stack />
                </h2>
                <ul>
                  {guide.prompt.teamGuide.map((item) => (
                    <li key={item.vi}>
                      <CopyText pair={item} stack />
                    </li>
                  ))}
                </ul>
              </section>
              <section className="card">
                <PromptBlock
                  caption={copy.learnPromptZero}
                  pair={guide.prompt.constitution}
                  copied={copied === "c0"}
                  onCopy={(button) => copyCommand("c0", guide.prompt.constitution, button)}
                />
              </section>
              <section className="card">
                <h2>
                  <CopyText pair={copy.learnPromptWeak} stack />
                </h2>
                <p>
                  <CopyText pair={guide.prompt.weakExample} stack />
                </p>
                <h2>
                  <CopyText pair={copy.learnPromptStrong} stack />
                </h2>
                <p>
                  <CopyText pair={guide.prompt.strongExample} stack />
                </p>
              </section>
              <section>
                <h2>
                  <CopyText pair={copy.learnPromptGates} stack />
                </h2>
                <p>
                  <CopyText pair={copy.learnPromptProgress} />: {done.filter((id) => guide.prompt.steps.some((step) => step.id === id)).length}/
                  {guide.prompt.steps.length}
                </p>
                <ol className="learn-session-list">
                  {guide.prompt.steps.map((step) => {
                    const marked = done.includes(step.id)
                    return (
                      <li key={step.id} className={marked ? "learn-session is-done" : "learn-session"}>
                        <div className="learn-session-head">
                          <h3>
                            <CopyText pair={step.title} stack />
                          </h3>
                          <button type="button" className={marked ? "learn-check is-on" : "learn-check"} onClick={() => toggle(step.id)}>
                            <CopyText pair={marked ? copy.learnMarked : copy.learnMarkDone} />
                          </button>
                        </div>
                        <p>
                          <strong>
                            <CopyText pair={copy.learnPromptWeak} />
                          </strong>
                          {": "}
                          <CopyText pair={step.weak} stack />
                        </p>
                        <p>
                          <strong>
                            <CopyText pair={copy.learnPromptWhy} />
                          </strong>
                          {": "}
                          <CopyText pair={step.why} stack />
                        </p>
                        <PromptBlock
                          caption={copy.learnPromptStrong}
                          pair={step.prompt}
                          copied={copied === step.id}
                          onCopy={(button) => copyCommand(step.id, step.prompt, button)}
                        />
                        <p>
                          <strong>
                            <CopyText pair={copy.learnPromptCheck} />
                          </strong>
                          {": "}
                          <CopyText pair={step.check} stack />
                        </p>
                        <p>
                          <strong>
                            <CopyText pair={copy.learnLookup} />
                          </strong>
                          {": "}
                          {step.lessonIds.map((id, index) => (
                            <span key={id}>
                              {index > 0 ? ", " : ""}
                              <Link to={`/hoc/${id}`}>{byId.get(id)?.order ?? id}</Link>
                            </span>
                          ))}
                        </p>
                      </li>
                    )
                  })}
                </ol>
              </section>
              <section className="card">
                <PromptBlock
                  caption={copy.learnPromptMaster}
                  pair={guide.prompt.master}
                  copied={copied === "master"}
                  onCopy={(button) => copyCommand("master", guide.prompt.master, button)}
                />
                <PromptBlock
                  caption={copy.learnPromptOrchestrator}
                  pair={guide.prompt.orchestrator}
                  copied={copied === "orchestrator"}
                  onCopy={(button) => copyCommand("orchestrator", guide.prompt.orchestrator, button)}
                />
                <PromptBlock
                  caption={copy.learnPromptRepair}
                  pair={guide.prompt.repair}
                  copied={copied === "repair"}
                  onCopy={(button) => copyCommand("repair", guide.prompt.repair, button)}
                />
                <PromptBlock
                  caption={copy.learnPromptAudit}
                  pair={guide.prompt.audit}
                  copied={copied === "audit"}
                  onCopy={(button) => copyCommand("audit", guide.prompt.audit, button)}
                />
              </section>
              <section>
                <h2>
                  <CopyText pair={copy.learnFinish} stack />
                </h2>
                <ul>
                  {guide.prompt.finish.map((item) => (
                    <li key={item.vi}>
                      <CopyText pair={item} stack />
                    </li>
                  ))}
                </ul>
              </section>
            </>
          )}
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
