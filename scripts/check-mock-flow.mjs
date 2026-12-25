import assert from 'node:assert/strict'
import { createPinia, setActivePinia } from 'pinia'
import { createServer } from 'vite'

process.env.VITE_USE_MOCK = 'true'
const storage = new Map()
globalThis.localStorage = {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
  removeItem: (key) => storage.delete(key),
}
globalThis.window = new EventTarget()

const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
try {
  const { setupMocks } = await server.ssrLoadModule('/src/mocks/index.ts')
  const { api } = await server.ssrLoadModule('/src/services/api.ts')
  const authService = await server.ssrLoadModule('/src/services/auth/auth.ts')
  const children = await server.ssrLoadModule('/src/services/profile/children.ts')
  const assessments = await server.ssrLoadModule('/src/services/assessment/assessments.ts')
  const results = await server.ssrLoadModule('/src/services/result/results.ts')
  const { getSchoolRecommendations } = await server.ssrLoadModule('/src/services/schools/schools.ts')
  const { getParentProfile } = await server.ssrLoadModule('/src/services/profile/parent.ts')
  const { useAuthStore } = await server.ssrLoadModule('/src/stores/auth/auth.ts')
  const { useAssessmentStore } = await server.ssrLoadModule('/src/stores/assessment/assessment.ts')
  setupMocks()
  setActivePinia(createPinia())

  const auth = useAuthStore()
  const valid = { phoneNumber: '081234567890', password: 'Lentera123' }
  await assert.rejects(auth.login({ ...valid, password: 'salah' }), (error) => error.status === 401)
  await auth.login(valid)
  assert.equal(auth.user.phoneNumber, '+6281234567890')
  assert.ok(storage.has('lentera_token'))
  await assert.rejects(auth.login({ ...valid, password: 'salah' }), (error) => error.status === 401)
  assert.ok(storage.has('lentera_token'))
  assert.equal((await authService.getMe()).id, auth.user.id)
  assert.equal((await getParentProfile()).name, 'Nadia Putri')

  const [, child] = await children.getChildren()
  assert.ok(child)
  const [template] = await assessments.getAssessments()
  const flow = useAssessmentStore()
  flow.setSelectedChild(child)
  assert.equal(flow.questions.length, 0)
  await assert.rejects(assessments.startAttempt(template.id, 'anak-orang-lain'), (error) => error.status === 404)

  const adapter = api.defaults.adapter
  let starts = 0
  let details = 0
  api.defaults.adapter = async (config) => {
    if (config.url.endsWith('/start') && ++starts === 1) {
      const error = { code: 'ASSESSMENT_COOLDOWN', details: { retryAt: '2026-12-30T06:00:00Z' } }
      throw { config, response: { status: 409, data: { error } } }
    }
    if (config.url.startsWith('/assessments/attempt/') && ++details === 1) {
      throw { config, response: { status: 500 } }
    }
    return adapter(config)
  }
  await assert.rejects(assessments.startAttempt(template.id, child.id), (error) =>
    error.code === 'ASSESSMENT_COOLDOWN' && error.cooldownUntil === '2026-12-30T06:00:00Z')
  const attempt = await assessments.startAttempt(template.id, child.id)
  await assert.rejects(assessments.getAttempt(attempt.id), (error) => error.status === 500)
  const detail = await assessments.getAttempt(attempt.id)
  assert.equal(starts, 2)
  assert.equal(attempt.version, 'responden-v1')
  assert.equal(detail.attempt.version, attempt.version)
  assert.deepEqual(detail.progress, { answered: 0, total: 48 })
  api.defaults.adapter = adapter

  assert.equal(detail.attempt.childId, child.id)
  assert.equal(detail.attempt.assessmentId, template.id)
  assert.throws(() => flow.loadAttempt({ ...detail, questions: [] }), /Belum ada pertanyaan/)
  flow.loadAttempt(detail)
  const questionCount = 48
  assert.deepEqual(flow.questions.map((question) => question.questionOrder), Array.from({ length: questionCount }, (_, index) => index + 1))
  assert.equal(new Set(flow.questions.map((question) => question.id)).size, questionCount)
  const categories = [
    ['Kemampuan Komunikasi dan Interaksi Sosial', 11],
    ['Regulasi Emosi', 7],
    ['Kemandirian (Activities of Daily Living/ADL)', 8],
    ['Kesiapan Akademik', 9],
    ['Persepsi Sensorik dan Kemampuan Motorik', 13],
  ]
  assert.deepEqual(flow.questions.map((question) => question.category),
    categories.flatMap(([category, count]) => Array(count).fill(category)))
  for (const question of flow.questions) {
    assert.equal(question.optionsSource, 'template')
    assert.deepEqual(question.options.map((option) => option.value), [1, 2, 3, 4])
    assert.ok(question.options.every((option) => option.description.trim()))
    assert.doesNotMatch(question.questionText, /profil cara komunikasi/i)
  }
  assert.equal(flow.questions.flatMap((question) => question.options).length, 192)
  // INS-03: C.2 menempati urutan 12–18. Butir durasi dikenali dari data pertanyaan, bukan dari posisinya.
  const emotion = flow.questions.filter((question) => question.category === 'Regulasi Emosi')
  assert.deepEqual(emotion.map((question) => question.questionOrder), [12, 13, 14, 15, 16, 17, 18])
  assert.equal(emotion.flatMap((question) => question.options).length, 28)
  const durations = emotion.filter((question) => /berapa lama/i.test(question.questionText))
  assert.equal(durations.length, 1)
  const [duration] = durations
  assert.equal(duration, emotion[6])
  assert.match(duration.questionText, /^Setelah tantrum, berapa lama/)
  assert.deepEqual(duration.options.map((option) => option.description.match(/(lebih dari 30|15 sampai 30|5 sampai 15|kurang dari 5) menit/)?.[1]),
    ['lebih dari 30', '15 sampai 30', '5 sampai 15', 'kurang dari 5'])

  // INS-06: C.5 menutup template pada urutan 36–48 dengan teks lengkap dari katalog.
  const sensory = flow.questions.filter((question) => question.category === 'Persepsi Sensorik dan Kemampuan Motorik')
  assert.deepEqual(sensory.map((question) => question.questionOrder), Array.from({ length: 13 }, (_, index) => index + 36))
  assert.deepEqual(sensory, flow.questions.slice(-13))
  assert.equal(sensory.flatMap((question) => question.options).length, 52)
  assert.match(sensory[0].questionText, /suara sehari-hari, misalnya suara blender\?$/)
  assert.match(sensory[0].options[3].description, /Kaget sebentar masih wajar$/)

  const baseOptions = flow.questions[0].options
  const legacy = assessments.mapQuestion({ id: 'lama' })
  assert.equal(legacy.optionsSource, 'legacy')
  assert.deepEqual(legacy.options.map(({ value }) => value), [1, 2, 3, 4, 5])
  for (const options of [
    undefined, null, [], 'opsi', baseOptions.slice(0, 3), [...baseOptions, { value: 5, description: 'Lima' }],
    baseOptions.map((option) => ({ ...option, value: 1 })),
    baseOptions.map((option) => ({ ...option, description: ' ' })),
    baseOptions.map((option) => ({ ...option, value: String(option.value) })),
  ]) {
    const broken = assessments.mapQuestion({ id: 'cacat', options }, true)
    assert.equal(broken.optionsSource, 'invalid')
    assert.equal(assessments.isValidAnswer(broken, 1), false)
  }

  for (const [version, options, source] of [
    ['v1', [], 'legacy'],
    [undefined, undefined, 'legacy'],
    ['responden-v1', [], 'invalid'],
    ['responden-v1', undefined, 'invalid'],
  ]) {
    api.defaults.adapter = async (config) => {
      const response = await adapter(config)
      const payload = response.data.data
      response.data = { data: {
        ...payload,
        attempt: { ...payload.attempt, version },
        questions: payload.questions.map((question) => ({ ...question, options })),
      } }
      return response
    }
    try {
      const variant = await assessments.getAttempt(attempt.id)
      assert.ok(variant.questions.every((question) => question.optionsSource === source))
      const expected = source === 'legacy' ? [1, 2, 3, 4, 5] : []
      assert.deepEqual(variant.questions[0].options.map(({ value }) => value), expected)
    } finally {
      api.defaults.adapter = adapter
    }
  }

  await assert.rejects(
    assessments.submitAnswers(attempt.id, { answers: [{ questionId: flow.questions[0].id, answer: 5 }] }),
    (error) => error.status === 422,
  )
  const [firstQuestion, secondQuestion] = flow.questions
  flow.setAnswer(firstQuestion.id, 2)
  flow.navigateTo(1)
  let catalogMode = 'incomplete'
  api.defaults.adapter = async (config) => {
    const response = await adapter(config)
    const detail = response.data.data
    if (catalogMode === 'incomplete') delete detail.questions[1].options
    if (catalogMode === 'wrong-template') detail.questions[1].assessmentId = 'template-lain'
    return response
  }
  try {
    await flow.reloadQuestions()
    assert.equal(flow.currentQuestion.id, secondQuestion.id)
    assert.equal(flow.currentQuestion.optionsSource, 'invalid')
    assert.equal(flow.getAnswer(firstQuestion.id), 2)
    flow.setAnswer(secondQuestion.id, 4)
    assert.equal(flow.answeredCount, 1)
    catalogMode = 'wrong-template'
    await assert.rejects(flow.reloadQuestions(), /tidak sesuai dengan template/)
    assert.equal(flow.currentQuestion.optionsSource, 'invalid')
    catalogMode = 'valid'
    await flow.reloadQuestions()
    assert.equal(flow.currentQuestion.optionsSource, 'template')
    assert.equal(flow.getAnswer(firstQuestion.id), 2)
  } finally {
    api.defaults.adapter = adapter
  }
  // Simpan otomatis: jawaban yang dipilih dikirim saat itu juga, sehingga attempt yang terhenti bisa dilanjutkan.
  assert.equal(flow.hasUnsavedAnswers(), true)
  api.defaults.adapter = async (config) => { throw { config, response: { status: 500 } } }
  await flow.saveProgress()
  assert.equal(flow.saveState, 'error')
  assert.equal(flow.hasUnsavedAnswers(), true)
  api.defaults.adapter = adapter
  await flow.saveProgress()
  assert.equal(flow.saveState, 'saved')
  assert.equal(flow.hasUnsavedAnswers(), false)
  assert.deepEqual((await assessments.getAttempt(attempt.id)).answers, [{ questionId: firstQuestion.id, answer: 2 }])
  flow.setAnswer(firstQuestion.id, 1)
  flow.setAnswer(firstQuestion.id, 4)
  await Promise.all([flow.saveProgress(), flow.saveProgress()])
  assert.deepEqual((await assessments.getAttempt(attempt.id)).answers, [{ questionId: firstQuestion.id, answer: 4 }])
  // Attempt yang terhenti diingat per pengguna, anak, dan asesmen.
  const draft = await server.ssrLoadModule('/src/services/assessment/draft.ts')
  draft.rememberAttempt(auth.user.id, template.id, child.id, attempt.id)
  assert.equal(draft.recallAttempt(auth.user.id, template.id, child.id), attempt.id)
  assert.equal(draft.recallAttempt('pengguna-lain', template.id, child.id), null)
  assert.equal(draft.recallAttempt(auth.user.id, template.id, 'anak-lain'), null)
  draft.forgetAttempt('attempt-lain')
  assert.equal(draft.recallAttempt(auth.user.id, template.id, child.id), attempt.id)
  draft.forgetAttempt(attempt.id)
  assert.equal(draft.recallAttempt(auth.user.id, template.id, child.id), null)

  for (const question of [...flow.questions].reverse()) flow.setAnswer(question.id, 3)
  // INS-03: pilihan durasi yang diganti memakai nilai terakhir dan ID pertanyaan dari template.
  flow.setAnswer(duration.id, 4)
  assert.equal(flow.getAnswer(duration.id), 4)
  let saves = 0
  let submits = 0
  api.defaults.adapter = async (config) => {
    if (config.url.endsWith('/answers')) {
      assert.deepEqual(JSON.parse(config.data).answers.map(({ questionId }) => questionId),
        flow.questions.map(({ id }) => id))
      assert.deepEqual(JSON.parse(config.data).answers.filter(({ questionId }) => questionId === duration.id),
        [{ questionId: duration.id, answer: 4 }])
      if (++saves === 1) throw { config, response: { status: 500 } }
    }
    if (config.url.endsWith('/submit') && ++submits === 1) {
      throw { config, response: { status: 503, data: { error: { code: 'METHODOLOGY_NOT_CONFIGURED' } } } }
    }
    const response = await adapter(config)
    if (config.url.endsWith('/submit')) response.data = { data: { id: '' } }
    return response
  }
  flow.setAnswer(flow.questions[0].id, 5)
  flow.setAnswer('bukan-butir', 4)
  assert.equal(flow.answeredCount, questionCount)
  assert.equal(flow.getAnswer(flow.questions[0].id), 3)
  await assert.rejects(flow.submitAssessment(), (error) => error.status === 500)
  const submitting = flow.submitAssessment()
  await assert.rejects(flow.submitAssessment(), /belum siap/)
  await assert.rejects(submitting, (error) => error.code === 'METHODOLOGY_NOT_CONFIGURED')
  assert.equal(flow.getAnswer(flow.questions[0].id), 3)
  const saved = await assessments.getAttempt(attempt.id)
  assert.equal(saved.answers.length, questionCount)
  assert.deepEqual(saved.progress, { answered: questionCount, total: questionCount })
  assert.equal(saved.answers.find(({ questionId }) => questionId === duration.id).answer, 4)
  flow.loadAttempt(saved)
  const id = await flow.submitAssessment()
  assert.equal(saves, 2)
  assert.equal(submits, 2)
  api.defaults.adapter = adapter
  assert.equal((await results.getResults()).length, 2)
  assert.equal((await results.getResult(id)).placement, 'Sekolah Inklusi')
  assert.ok((await results.getResult(id)).childName, 'hasil menyebut nama anaknya')
  assert.equal((await getSchoolRecommendations(id)).length, 2)

  const { reportFileName } = await server.ssrLoadModule('/src/composables/result/useResultPdf.ts')
  assert.equal(reportFileName('Ni Ketut dianaswari', '2026-12-24T06:12:00Z'), 'LENTERA-RiwayatAsesmen-NiKetutDianaswari-24-12-2026.pdf')
  assert.equal(reportFileName(' A/B. ', '2026-12-24'), 'LENTERA-RiwayatAsesmen-AB-24-12-2026.pdf')
  assert.equal(reportFileName('', 'bukan-tanggal'), 'LENTERA-RiwayatAsesmen.pdf')
  assert.equal(reportFileName('Alya Putri', '2026-12-25', 'short'), 'LENTERA-RiwayatAsesmen-AlyaPutri-25-12-2026-Ringkas.pdf')
  const pdf = new Blob(['%PDF-1.4'], { type: 'application/pdf' })
  const variants = []
  api.defaults.adapter = async (config) => {
    assert.equal(config.responseType, 'blob')
    variants.push(config.params?.variant ?? 'full')
    if (config.url.endsWith('/missing/pdf')) {
      const data = new Blob([JSON.stringify({ error: { code: 'NOT_FOUND' } })], { type: 'application/json' })
      throw { config, response: { status: 404, data } }
    }
    const data = config.url.endsWith('/wrong-format/pdf') ? new Blob(['{}'], { type: 'application/json' }) : pdf
    return { config, status: 200, statusText: 'OK', headers: {}, data }
  }
  try {
    assert.equal(await results.downloadResultPdf(id), pdf)
    assert.equal(await results.downloadResultPdf(id, 'short'), pdf)
    assert.deepEqual(variants, ['full', 'short'])
    await assert.rejects(results.downloadResultPdf('missing'), (error) => error.status === 404 && error.code === 'NOT_FOUND')
    await assert.rejects(results.downloadResultPdf('wrong-format'), (error) => error.message === 'Server tidak mengirim dokumen PDF.')
  } finally {
    api.defaults.adapter = adapter
  }

  await auth.logout()
  assert.equal(auth.isAuthenticated, false)
  assert.equal(storage.has('lentera_token'), false)
  const newAccount = { phoneNumber: '081222222222', password: 'contoh123' }
  await assert.rejects(authService.register({ ...newAccount, password: 'pendek' }), (error) => error.status === 422)
  await assert.rejects(authService.register({ ...newAccount, password: 'é'.repeat(37) }), (error) => error.status === 422)
  await auth.register(newAccount)
  await assert.rejects(authService.register(newAccount), (error) => error.status === 409)
  assert.equal(auth.isAuthenticated, true)
  assert.equal((await children.getChildren()).length, 0)
  assert.equal((await results.getResults()).length, 0)
  await assert.rejects(results.getResult(id), (error) => error.status === 404)
  // PRO-01: /parents/me answers the bare profile; a rejected save keeps what was stored.
  const { useParentStore } = await server.ssrLoadModule('/src/stores/profile/parent.ts')
  const parent = useParentStore()
  await parent.fetchProfile()
  assert.equal(parent.hasLoaded, true)
  assert.equal(parent.profile.name, '')
  const profileInput = { name: 'Sari Dewi', birthDate: '1990-01-31', gender: 'Perempuan', address: 'Jl. Uji 1' }
  await parent.updateProfile({ ...profileInput, latitude: -8.65, longitude: 115.21 })
  assert.equal(parent.profile.address, 'Jl. Uji 1')
  assert.equal(parent.profile.latitude, -8.65)
  await assert.rejects(parent.updateProfile({ ...profileInput, name: ' ' }), (error) => error.status === 422)
  assert.equal(parent.profile.name, 'Sari Dewi')
  assert.equal(parent.error, null)
  assert.equal(parent.isLoading, false)
  await parent.fetchProfile()
  assert.equal(parent.profile.birthDate, '1990-01-31')
  assert.equal(parent.profile.longitude, 115.21)
  await parent.updateProfile({ name: 'Sari Dewi' })
  assert.equal(parent.profile.birthDate, '')
  assert.equal(parent.profile.gender, '')
  assert.equal(parent.profile.latitude, undefined)

  // PRO-02: several children, the chosen one stays in sync, other accounts' IDs are refused.
  const { useChildrenStore } = await server.ssrLoadModule('/src/stores/profile/children.ts')
  const { getChild } = await server.ssrLoadModule('/src/services/profile/children.ts')
  const childrenStore = useChildrenStore()
  const assessment = useAssessmentStore()
  await childrenStore.fetchChildren()
  assert.equal(childrenStore.children.length, 0)
  const childInput = { name: 'Anak Satu', birthDate: '2018-03-04', gender: 'Laki-laki', communicationModes: ['lisan', 'gambar'], communicationOther: '' }
  const first = await childrenStore.createChild(childInput)
  const second = await childrenStore.createChild({ ...childInput, name: 'Anak Dua', gender: 'Perempuan' })
  assessment.setSelectedChild(second)
  await childrenStore.updateChild(first.id, { ...childInput, name: 'Anak Satu Baru' })
  assert.equal(assessment.selectedChild.id, second.id)
  await childrenStore.updateChild(second.id, { ...childInput, name: 'Anak Dua Baru' })
  assert.equal(assessment.selectedChild.name, 'Anak Dua Baru')
  await childrenStore.fetchChildren()
  assert.deepEqual(childrenStore.children.map((child) => child.name), ['Anak Satu Baru', 'Anak Dua Baru'])
  assert.deepEqual(childrenStore.children[0].communicationModes, ['lisan', 'gambar'])
  await assert.rejects(getChild('demo-child-1'), (error) => error.status === 404)
  await assert.rejects(childrenStore.updateChild('demo-child-1', childInput), (error) => error.status === 404)
  await auth.logout()
  assert.equal(childrenStore.children.length, 0)
  assert.equal(assessment.selectedChild, null)
  assert.equal(parent.profile, null)
  await auth.login(newAccount)

  api.defaults.adapter = async (config) => ({ config, status: 200, headers: {}, data: { data: { user: {} } } })
  try {
    await assert.rejects(authService.login(valid), (error) => error.message === 'API tidak mengembalikan sesi yang valid.')
  } finally {
    api.defaults.adapter = adapter
  }

  setActivePinia(createPinia())
  const restored = useAuthStore()
  await restored.initialize()
  assert.equal(restored.user.phoneNumber, '+6281222222222')

  storage.set('lentera_token', 'mock:invalid')
  setActivePinia(createPinia())
  const rejected = useAuthStore()
  await rejected.initialize()
  assert.equal(rejected.isAuthenticated, false)
  assert.equal(storage.has('lentera_token'), false)
  console.log('Alur mock: validasi akun, pemulihan sesi, profil, attempt, simpan otomatis, cooldown, hasil dan PDF lulus.')
} finally {
  await server.close()
}
