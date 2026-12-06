import { useMemo, useState, type FormEvent } from 'react'
import { apiPost, isDatabaseMissing } from '../api/client'
import type { Niche, Pack } from '../api/types'
import { useApi } from '../api/useApi'
import { useI18n } from '../i18n/I18nProvider'
import type { MessageKey } from '../i18n/messages'
import { countTone } from '../tone/countTone'
import { DataGate, PageHeader } from '../ui'
import { EMPTY_GOAL, EMPTY_REFS, type Goal, type References } from '../clients/references'
import { GoalStep, ReferencesStep } from './ClientInputs'
import { ageRange, SubNichePicker } from './SubNiches'
import { ToneCount } from './ToneCount'

// Audience first, then the goal: every later step and every script must fit both.
const STEPS: MessageKey[] = ['wiz.stepNiche', 'wiz.stepSegments', 'wiz.stepGoal', 'wiz.stepPlatforms', 'wiz.stepTone', 'wiz.stepRefs', 'wiz.stepApprovers']
const LAST = STEPS.length
const PLATFORMS = ['Instagram Reels', 'TikTok', 'YouTube Shorts', 'Facebook', 'LinkedIn']
const DIALECTS = ['egyptian', 'gulf', 'msa', 'english'] as const
const AWARENESS = ['discovering', 'comparing', 'ready'] as const
const MOTIVES = ['looks', 'health', 'money', 'time'] as const

type Segment = {
  name: string
  life: string
  dialect: (typeof DIALECTS)[number]
  gender: 'masc' | 'fem'
  awareness: (typeof AWARENESS)[number]
  platform: string
  motivation: (typeof MOTIVES)[number]
}
const EMPTY_SEGMENT: Segment = { name: '', life: '', dialect: 'egyptian', gender: 'masc', awareness: 'discovering', platform: '', motivation: 'looks' }

function PackSummary() {
  const { t, pick, lang } = useI18n()
  const [state] = useApi<Pack>('/packs/fitness')
  if (state.status !== 'ok') return null
  const p = state.data
  const parts: [number, MessageKey][] = [
    [p.pillars.length, 'wiz.pillars'],
    [p.formats.length, 'wiz.formats'],
    [p.dictionary.length, 'wiz.words'],
    [p.rules.length, 'wiz.rules'],
    [p.metrics.length, 'wiz.metrics'],
  ]
  return (
    <div className="banner banner-ok" role="status" style={{ marginBlockStart: 16 }}>
      <p>
        {t('wiz.packLoaded')} {pick(p.name)} <bdi>{p.version}</bdi>: {parts.map(([n, k]) => `${n} ${t(k)}`).join(lang === 'ar' ? '، ' : ', ')}
      </p>
    </div>
  )
}

function ApprovalPath({ coachIsClient, setCoachIsClient }: { coachIsClient: boolean; setCoachIsClient: (v: boolean) => void }) {
  const { t, pick } = useI18n()
  const [state, retry] = useApi<Pack>('/packs/fitness')
  return (
    <div className="stack">
      <b>{t('wiz.pathFromPack')}</b>
      <DataGate state={state} retry={retry} rows={1}>
        {(p) => (
          <ol className="stepper stepper-vertical">
            {p.approval_path.map((s, i) => (
              <li key={s.id} data-state={s.merge_when_same_person_as && coachIsClient ? 'pending' : 'done'}>
                {i + 1}. {pick(s.name)}
              </li>
            ))}
          </ol>
        )}
      </DataGate>
      <div className="banner" role="status">
        <p>{t('wiz.mergeHelp')}</p>
      </div>
      <label className="row">
        <input type="checkbox" checked={coachIsClient} onChange={(e) => setCoachIsClient(e.target.checked)} /> {t('wiz.coachIsClient')}
      </label>
    </div>
  )
}

/** S2. Five steps, as in the prototype. Saving needs the database; nothing is kept in the browser. */
export function NewClient() {
  const { t, pick, lang } = useI18n()
  const [niches, retryNiches] = useApi<Niche[]>('/niches')
  const [step, setStep] = useState(1)
  const [name, setName] = useState('')
  const [niche, setNiche] = useState<string | null>(null)
  const [subniche, setSubniche] = useState<string | null>(null)
  // Which sub-niche the segment draft was filled from, so a changed pick refills it.
  const [prefilledFrom, setPrefilledFrom] = useState<string | null>(null)
  const nicheList = niches.status === 'ok' ? niches.data : []
  const picked = nicheList.find((n) => n.id === niche)
  const chooseNiche = (id: string) => {
    if (id !== niche) setSubniche(null)
    setNiche(id)
  }
  const [segments, setSegments] = useState<Segment[]>([])
  const [draft, setDraft] = useState<Segment>(EMPTY_SEGMENT)
  const [platforms, setPlatforms] = useState<Record<string, boolean>>({ 'Instagram Reels': true, TikTok: true, 'YouTube Shorts': true })
  const [samples, setSamples] = useState('')
  const [consent, setConsent] = useState(false)
  const [removed, setRemoved] = useState<Set<string>>(() => new Set())
  const counted = useMemo(() => countTone(samples), [samples])
  const topWords = counted.words.filter((w) => !removed.has(w.key))
  const topPhrases = counted.phrases.filter((p) => !removed.has(p.key))
  const [coachIsClient, setCoachIsClient] = useState(true)
  const [goal, setGoal] = useState<Goal>(EMPTY_GOAL)
  const [refs, setRefs] = useState<References>(EMPTY_REFS)
  const [message, setMessage] = useState<MessageKey | null>(null)
  const [saving, setSaving] = useState(false)

  const addSegment = (e: FormEvent) => {
    e.preventDefault()
    if (!draft.name.trim()) return
    setSegments((s) => [...s, { ...draft, name: draft.name.trim(), life: draft.life.trim(), platform: draft.platform.trim() }])
    setDraft(EMPTY_SEGMENT)
  }

  const next = () => {
    setMessage(null)
    if (step === 1 && (!name.trim() || !niche)) {
      setMessage('wiz.needName')
      return
    }
    if (step === 1 && !picked?.live) {
      setMessage('wiz.needLive')
      return
    }
    // The sub-niche is one exact person: start the first audience segment from it.
    const sub = picked?.subniches?.find((s) => s.id === subniche)
    if (step === 1 && segments.length === 0 && (sub?.id ?? null) !== prefilledFrom) {
      // Only overwrite a draft that is empty or that we filled ourselves.
      if (sub && (!draft.name || prefilledFrom)) {
        setDraft({
          ...EMPTY_SEGMENT,
          name: pick(sub.name),
          life: `${ageRange(sub.age, t)}${t('sub.sep')} ${pick(sub.place)}`,
          dialect: sub.dialect,
          gender: sub.gender === 'fem' ? 'fem' : 'masc',
        })
        setPrefilledFrom(sub.id)
      } else if (!sub && prefilledFrom) {
        setDraft(EMPTY_SEGMENT)
        setPrefilledFrom(null)
      }
    }
    if (step === 3 && !goal.type) {
      setMessage('wiz.needGoal')
      return
    }
    setStep((s) => Math.min(LAST, s + 1))
  }

  const save = async () => {
    setSaving(true)
    setMessage(null)
    try {
      await apiPost('/clients', {
        name: name.trim(),
        niche,
        subniche,
        segments,
        goal: { ...goal, detail: goal.detail.trim(), target: goal.target.trim() },
        references: refs,
        platforms: Object.keys(platforms).filter((p) => platforms[p]),
        tone: consent
          ? { samples, consent: true, top_words: topWords.map((w) => w.text), top_phrases: topPhrases.map((p) => p.text) }
          : null,
        approval: { coach_is_client: coachIsClient },
        ui_lang: lang,
      })
    } catch (e) {
      setMessage(isDatabaseMissing(e) ? 'wiz.saveNoDb' : 'wiz.saveFailed')
    } finally {
      setSaving(false)
    }
  }

  const field = <K extends keyof Segment>(k: K, v: Segment[K]) => setDraft((d) => ({ ...d, [k]: v }))

  return (
    <>
      <PageHeader title={t('nav.newClient')} />
      <ol className="wizard-steps" aria-label={t('wiz.steps')}>
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i + 1 === step ? 'step' : undefined} className={i + 1 < step ? 'done' : undefined}>
            {i + 1}. {t(s)}
            {i + 1 < step ? <span className="visually-hidden"> ({t('wiz.stepDone')})</span> : null}
          </li>
        ))}
      </ol>
      <div className="card">
        {step === 1 && (
          <>
            <label className="field" style={{ maxInlineSize: 420 }}>
              {t('wiz.clientName')}
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} dir="auto" maxLength={120} />
            </label>
            <h2 style={{ marginBlock: '20px 8px', fontSize: 'var(--text-md)' }}>{t('wiz.pickNiche')}</h2>
            <DataGate state={niches} retry={retryNiches} rows={1}>
              {(list) => (
                <div className="grid grid-3">
                  {list.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      className="card niche-card"
                      aria-pressed={niche === n.id}
                      data-live={n.live}
                      onClick={() => chooseNiche(n.id)}
                    >
                      <b>{pick(n.name)}</b>
                      {n.live ? <span className="badge badge-ok">{t('wiz.live')}</span> : <span className="badge badge-soon">{t('wiz.soon')}</span>}
                      {n.note ? <span className="meta">{pick(n.note)}</span> : null}
                    </button>
                  ))}
                </div>
              )}
            </DataGate>
            {picked ? <SubNichePicker key={picked.id} nicheId={picked.id} items={picked.subniches ?? []} value={subniche} onChange={setSubniche} /> : null}
            {niche === 'fitness' ? <PackSummary /> : null}
          </>
        )}

        {step === 2 && (
          <div className="stack">
            <p className="muted">{t('wiz.segmentsHelp')}</p>
            {prefilledFrom && segments.length === 0 ? <p className="meta">{t('sub.prefilled')}</p> : null}
            <p className="meta">{t('wiz.audienceNote')}</p>
            {segments.length === 0 ? <p className="meta">{t('wiz.noSegments')}</p> : null}
            {segments.map((s, i) => (
              <div className="card" key={`${s.name}-${i}`}>
                <div className="spread">
                  <b dir="auto">{s.name}</b>
                  <span className="badge">
                    {t(`dialect.${s.dialect}`)} · {t(`gender.${s.gender}`)}
                  </span>
                </div>
                <dl className="dims" style={{ marginBlock: '12px 0' }}>
                  <div>
                    <dt>{t('wiz.lifeStage')}</dt>
                    <dd dir="auto">{s.life || '—'}</dd>
                  </div>
                  <div>
                    <dt>{t('wiz.awareness')}</dt>
                    <dd>{t(`aware.${s.awareness}`)}</dd>
                  </div>
                  <div>
                    <dt>{t('wiz.platform')}</dt>
                    <dd>
                      <bdi>{s.platform || '—'}</bdi>
                    </dd>
                  </div>
                  <div>
                    <dt>{t('wiz.motivation')}</dt>
                    <dd>{t(`motive.${s.motivation}`)}</dd>
                  </div>
                </dl>
                <button className="btn btn-ghost btn-sm" type="button" onClick={() => setSegments((x) => x.filter((_, j) => j !== i))}>
                  {t('wiz.remove')}
                </button>
              </div>
            ))}
            <form className="card stack" onSubmit={addSegment}>
              <div className="grid grid-2">
                <label className="field">
                  {t('wiz.segmentName')}
                  <input className="input" value={draft.name} onChange={(e) => field('name', e.target.value)} dir="auto" maxLength={80} />
                </label>
                <label className="field">
                  {t('wiz.lifeStage')}
                  <input className="input" value={draft.life} onChange={(e) => field('life', e.target.value)} dir="auto" maxLength={120} />
                </label>
                <label className="field">
                  {t('wiz.dialect')}
                  <select className="select" value={draft.dialect} onChange={(e) => field('dialect', e.target.value as Segment['dialect'])}>
                    {DIALECTS.map((d) => (
                      <option key={d} value={d}>
                        {t(`dialect.${d}`)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  {t('wiz.gender')}
                  <select className="select" value={draft.gender} onChange={(e) => field('gender', e.target.value as Segment['gender'])}>
                    <option value="masc">{t('gender.masc')}</option>
                    <option value="fem">{t('gender.fem')}</option>
                  </select>
                </label>
                <label className="field">
                  {t('wiz.awareness')}
                  <select className="select" value={draft.awareness} onChange={(e) => field('awareness', e.target.value as Segment['awareness'])}>
                    {AWARENESS.map((a) => (
                      <option key={a} value={a}>
                        {t(`aware.${a}`)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  {t('wiz.platform')}
                  <input className="input" value={draft.platform} onChange={(e) => field('platform', e.target.value)} dir="auto" maxLength={80} />
                </label>
                <label className="field">
                  {t('wiz.motivation')}
                  <select className="select" value={draft.motivation} onChange={(e) => field('motivation', e.target.value as Segment['motivation'])}>
                    {MOTIVES.map((m) => (
                      <option key={m} value={m}>
                        {t(`motive.${m}`)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div>
                <button className="btn btn-secondary" type="submit">
                  + {t('wiz.addSegment')}
                </button>
              </div>
            </form>
          </div>
        )}

        {step === 3 && <GoalStep goal={goal} setGoal={setGoal} />}

        {step === 4 && (
          <>
            <div className="chips">
              {PLATFORMS.map((p) => (
                <button key={p} type="button" className="chip" aria-pressed={!!platforms[p]} onClick={() => setPlatforms((x) => ({ ...x, [p]: !x[p] }))}>
                  <bdi>{p}</bdi>
                </button>
              ))}
            </div>
            <p className="meta" style={{ marginBlockStart: 12 }}>
              {t('wiz.platformsHelp')}
            </p>
          </>
        )}

        {step === 5 && (
          <>
            <label className="field">
              {t('wiz.toneSamples')}
              <textarea className="input" rows={5} value={samples} onChange={(e) => setSamples(e.target.value)} dir="auto" maxLength={20000} />
            </label>
            <p className="meta">{t('wiz.countHelp')}</p>
            <label className="row" style={{ marginBlockStart: 12 }}>
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> {t('wiz.consent')}
            </label>
            <p className="meta">{consent ? t('wiz.toneLater') : t('wiz.noConsent')}</p>
            {consent ? (
              <ToneCount
                words={topWords}
                phrases={topPhrases}
                total={counted.total}
                onRemove={(key) => setRemoved((r) => new Set(r).add(key))}
              />
            ) : null}
          </>
        )}

        {step === 6 && <ReferencesStep refs={refs} setRefs={setRefs} />}

        {step === LAST && <ApprovalPath coachIsClient={coachIsClient} setCoachIsClient={setCoachIsClient} />}

        {message ? (
          <div className={`banner wiz-alert ${message === 'wiz.needName' || message === 'wiz.needGoal' ? 'banner-warn' : 'banner-stop'}`} role="alert">
            <p>{t(message)}</p>
          </div>
        ) : null}

        <div className="row" style={{ marginBlockStart: 24 }}>
          {step > 1 ? (
            <button className="btn btn-ghost" type="button" onClick={() => setStep((s) => s - 1)}>
              {t('wiz.back')}
            </button>
          ) : null}
          {step < LAST ? (
            <button className="btn btn-primary" type="button" onClick={next}>
              {t('wiz.next')}
            </button>
          ) : (
            <button className="btn btn-primary" type="button" onClick={save} disabled={saving}>
              {t('wiz.finish')}
            </button>
          )}
          <span className="kbd-note">{t('wiz.target')}</span>
        </div>
      </div>
    </>
  )
}
