import type { AxiosRequestConfig } from 'axios'
import MockAdapter from 'axios-mock-adapter'
import { api } from '@/services/api'
import type { User } from '@/types/auth/auth'
import type { Child } from '@/types/profile/child'
import type { EntityId } from '@/types/common'
import type { ParentProfile } from '@/types/profile/parent'
import type { AssessmentAnswerInput, AssessmentAttempt, AssessmentQuestionDto } from '@/types/assessment/assessment'
import type { AssessmentResultDetail } from '@/types/result/result'
import { PHONE_PATTERN } from '@/utils/phone'
import { respondentInstrument } from './respondentInstrument'

interface DemoAccount {
  user: User
  password: string
  profile: ParentProfile
  children: Child[]
  results: AssessmentResultDetail[]
  attempts: Map<string, { attempt: AssessmentAttempt; answers: Map<string, AssessmentAnswerInput> }>
}

type Reply = [number, unknown?]

/** Development-only API fixture. No value here is a research result or a DSS rule. */
export function setupMocks() {
  if (import.meta.env.VITE_USE_MOCK !== 'true' || !import.meta.env.DEV) return

  const mock = new MockAdapter(api, { delayResponse: 350 })
  const now = () => new Date().toISOString()
  let sequence = 0

  const template = {
    id: 'demo-template',
    name: 'Simulasi Asesmen Lengkap',
    description: 'Asesmen ini mencakup 48 pertanyaan dalam 5 bagian. Pilih satu jawaban yang paling sesuai dengan kondisi anak saat ini. Jika belum sempat mengamati, tanyakan kepada guru atau terapis anak.',
    version: 'responden-v1',
    isActive: true,
    createdAt: now(),
  }
  // Same shape as the backend catalogue: ordered questions with `options: [{ value, description }]`.
  const questions: AssessmentQuestionDto[] = respondentInstrument
    .flatMap(({ category, items }) => items.map((item) => ({ category, ...item })))
    .map(({ category, question, options }, index) => ({
      id: `demo-question-${index + 1}`,
      assessmentId: template.id,
      category,
      questionOrder: index + 1,
      questionText: question,
      options: options.map((description, score) => ({ value: score + 1, description })),
    }))
  const acceptsAnswer = ({ questionId, answer }: AssessmentAnswerInput) => {
    const options = questions.find((q) => String(q.id) === String(questionId))?.options as { value: number }[] | undefined
    return options?.some((option) => option.value === answer) ?? false
  }

  function sampleResult(id: string, attemptId: EntityId, createdAt: string, child?: Child): AssessmentResultDetail {
    return {
      id,
      attemptId,
      childId: child?.id,
      childName: child?.name,
      totalScore: 3.4,
      classification: 'Level 1',
      placement: 'Sekolah Inklusi',
      interpretation: 'Ini simulasi respons hasil dari backend mock. Level dan jalur yang ditampilkan bukan hasil perhitungan atas jawaban Anda dan bukan kesimpulan penelitian.',
      recommendationExplanation: 'Penjelasan contoh untuk menguji tampilan hasil. Penjelasan nyata harus disediakan oleh backend setelah metode penelitian ditetapkan.',
      createdAt,
      recommendedSchools: [
        {
          id: `${id}-school-1`, resultId: id, schoolId: 'demo-school-1', rank: 1,
          reason: 'Alasan contoh dari backend mock; bukan penilaian sekolah nyata.', createdAt,
          school: {
            id: 'demo-school-1', name: 'SD Inklusi Cakrawala (simulasi)',
            schoolType: 'Sekolah Inklusi', address: 'Jl. Contoh No. 12', city: 'Denpasar',
            description: 'Sekolah fiktif untuk menguji tampilan rekomendasi.', createdAt,
            googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Denpasar%2C+Bali',
            websiteUrl: 'https://example.com/',
          },
        },
        {
          id: `${id}-school-2`, resultId: id, schoolId: 'demo-school-2', rank: 2,
          reason: 'Alasan contoh dari backend mock; bukan penilaian sekolah nyata.', createdAt,
          school: {
            id: 'demo-school-2', name: 'SD Inklusi Pelita (simulasi)',
            schoolType: 'Sekolah Inklusi', address: 'Jl. Ilustrasi No. 8', city: 'Denpasar',
            description: 'Sekolah fiktif untuk menguji tampilan rekomendasi.', createdAt,
          },
        },
      ],
    }
  }

  const demoUser: User = { id: 'demo-user', phoneNumber: '+6281234567890', createdAt: now() }
  const demoChildren: Child[] = [
    { id: 'demo-child-1', parentId: 'demo-parent', name: 'Alya Putri', birthDate: '2015-05-21', gender: 'Perempuan', createdAt: now() },
    { id: 'demo-child-2', parentId: 'demo-parent', name: 'Bima Putra', birthDate: '2019-02-08', gender: 'Laki-laki', createdAt: now() },
  ]
  const demoAccount: DemoAccount = {
    user: demoUser,
    password: 'Lentera123',
    profile: {
      id: 'demo-parent', userId: demoUser.id, name: 'Nadia Putri',
      birthDate: '1988-09-12', gender: 'Perempuan', address: 'Denpasar, Bali', createdAt: now(),
    },
    children: demoChildren,
    results: [sampleResult('demo-result-history', 'demo-attempt-history', new Date(Date.now() - 14 * 86400000).toISOString(), demoChildren[0])],
    attempts: new Map(),
  }
  const accounts = new Map<string, DemoAccount>([[demoUser.phoneNumber, demoAccount]])
  const current = () => {
    const token = localStorage.getItem('lentera_token')
    return token?.startsWith('mock:') ? accounts.get(token.slice(5)) : undefined
  }
  const secure = (handler: (config: AxiosRequestConfig, account: DemoAccount) => Reply) =>
    (config: AxiosRequestConfig): Reply => {
      const account = current()
      if (!account) return [401, { error: { code: 'UNAUTHORIZED' } }]
      const [status, data] = handler(config, account)
      return status < 300 && status !== 204 ? [status, { data }] : [status, data]
    }
  const payload = (config: AxiosRequestConfig) => JSON.parse(config.data ?? '{}')
  const lastId = (config: AxiosRequestConfig) => config.url?.split('/').pop() ?? ''
  const attemptId = (config: AxiosRequestConfig) => config.url?.split('/')[3] ?? ''

  mock.onPost('/auth/register').reply((config) => {
    // Mirrors lentera-backend: 422 for an invalid phone/password, 409 for a duplicate phone.
    const { phoneNumber, password } = payload(config)
    const passwordBytes = typeof password === 'string' ? new TextEncoder().encode(password).length : 0
    if (!PHONE_PATTERN.test(phoneNumber ?? '') || passwordBytes < 8 || passwordBytes > 72) return [422, {}]
    if (accounts.has(phoneNumber)) return [409, {}]
    const user: User = { id: `demo-user-${++sequence}`, phoneNumber, createdAt: now() }
    // Like the backend, registration creates an empty parent profile.
    const profile: ParentProfile = { id: `demo-parent-${++sequence}`, userId: user.id, name: '', address: '', birthDate: '', gender: '' }
    accounts.set(phoneNumber, { user, password, profile, children: [], results: [], attempts: new Map() })
    return [201, { data: { user, accessToken: `mock:${phoneNumber}`, tokenType: 'Bearer' } }]
  })
  mock.onPost('/auth/login').reply((config) => {
    const { phoneNumber, password } = payload(config)
    const account = accounts.get(phoneNumber)
    return account && account.password === password
      ? [200, { data: { user: account.user, accessToken: `mock:${phoneNumber}`, tokenType: 'Bearer' } }] : [401, {}]
  })
  mock.onGet('/auth/me').reply(secure((_config, account) => [200, { user: account.user, profile: account.profile }]))
  mock.onPost('/auth/logout').reply(204)

  mock.onGet('/parents/me').reply(secure((_config, account) => [200, account.profile]))
  mock.onPut('/parents/me').reply(secure((config, account) => {
    // Like the backend: name is required and the body replaces every profile field.
    const body = payload(config)
    if (!String(body.name ?? '').trim()) return [422, {}]
    account.profile = { id: account.profile.id, userId: account.user.id, address: '', birthDate: '', gender: '', ...body }
    return [200, account.profile]
  }))

  mock.onGet('/children').reply(secure((_config, account) => [200, [...account.children]]))
  mock.onGet(/\/children\/[^/]+$/).reply(secure((config, account) => {
    const child = account.children.find((item) => String(item.id) === lastId(config))
    return child ? [200, child] : [404, {}]
  }))
  mock.onPost('/children').reply(secure((config, account) => {
    const child: Child = {
      id: `demo-created-child-${++sequence}`, parentId: account.profile.id,
      ...payload(config), createdAt: now(),
    }
    account.children.push(child)
    return [201, child]
  }))
  mock.onPut(/\/children\/[^/]+$/).reply(secure((config, account) => {
    const index = account.children.findIndex((item) => String(item.id) === lastId(config))
    if (index < 0) return [404, {}]
    account.children[index] = { ...account.children[index]!, ...payload(config) }
    return [200, account.children[index]]
  }))

  mock.onGet('/assessments').reply(secure(() => [200, [template]]))
  mock.onPost(/\/assessments\/[^/]+\/start$/).reply(secure((config, account) => {
    if (config.url?.split('/')[2] !== template.id) return [404, {}]
    const { childId } = payload(config)
    if (!account.children.some((child) => String(child.id) === String(childId))) return [404, {}]
    const id = `demo-attempt-${++sequence}`
    const attempt = { id, childId, assessmentId: template.id, version: template.version, status: 'in_progress', startedAt: now() }
    account.attempts.set(id, { attempt, answers: new Map() })
    return [201, attempt]
  }))
  mock.onGet(/\/assessments\/attempt\/[^/]+$/).reply(secure((config, account) => {
    const detail = account.attempts.get(attemptId(config))
    return detail ? [200, {
      attempt: detail.attempt,
      questions,
      answers: Array.from(detail.answers.values()),
      progress: { answered: detail.answers.size, total: questions.length },
    }] : [404, {}]
  }))
  mock.onPost(/\/assessments\/attempt\/[^/]+\/answers$/).reply(secure((config, account) => {
    const attempt = account.attempts.get(attemptId(config))
    if (!attempt) return [404, {}]
    if (attempt.attempt.status !== 'in_progress') return [409, {}]
    const answers = payload(config).answers as AssessmentAnswerInput[]
    if (!Array.isArray(answers) || !answers.length ||
        new Set(answers.map((answer) => String(answer.questionId))).size !== answers.length ||
        !answers.every(acceptsAnswer)) return [422, {}]
    for (const answer of answers) attempt.answers.set(String(answer.questionId), answer)
    return [204]
  }))
  mock.onPost(/\/assessments\/attempt\/[^/]+\/submit$/).reply(secure((config, account) => {
    const id = attemptId(config)
    const attempt = account.attempts.get(id)
    if (!attempt) return [404, {}]
    if (attempt.attempt.status !== 'in_progress' || attempt.answers.size !== questions.length) return [409, {}]
    const resultId = `demo-result-${++sequence}`
    const child = account.children.find((item) => String(item.id) === String(attempt.attempt.childId))
    const result = sampleResult(resultId, id, now(), child)
    account.results.unshift(result)
    attempt.attempt.status = 'completed'
    attempt.attempt.completedAt = result.createdAt
    return [200, result]
  }))

  mock.onGet('/results').reply(secure((_config, account) => [200, account.results]))
  mock.onGet(/\/results\/[^/]+$/).reply(secure((config, account) => {
    const result = account.results.find((item) => String(item.id) === lastId(config))
    return result ? [200, result] : [404, {}]
  }))
  mock.onGet(/\/recommendations\/result\/[^/]+$/).reply(secure((config, account) => {
    const result = account.results.find((item) => String(item.id) === lastId(config))
    return result ? [200, result.recommendedSchools ?? []] : [404, {}]
  }))
  mock.onGet(/\/results\/[^/]+\/pdf$/).reply(404)
  mock.onAny().reply(404)
}
