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
  await flow.loadAssessment(template.id)
  assert.equal(flow.template.id, template.id)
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
  await assert.rejects(flow.startAttempt(template.id), (error) =>
    error.code === 'ASSESSMENT_COOLDOWN' && error.cooldownUntil === '2026-12-30T06:00:00Z')
  await assert.rejects(flow.startAttempt(template.id), (error) => error.status === 500)
  const attempt = await flow.startAttempt(template.id)
  assert.equal(starts, 2)
  api.defaults.adapter = adapter

  assert.equal(attempt.childId, child.id)
  assert.equal(attempt.assessmentId, template.id)
  // Instrumen versi responden: 48 butir, empat opsi berskor 1–4 per butir, 192 deskripsi.
  const { questions } = flow
  assert.equal(flow.template.version, template.version)
  assert.deepEqual(questions.map((question) => question.questionOrder), Array.from({ length: 48 }, (_, i) => i + 1))
  assert.equal(new Set(questions.map((question) => question.id)).size, 48)
  const perCategory = Object.entries(Object.groupBy(questions, (question) => question.category))
  assert.deepEqual(perCategory.map(([category, items]) => [category, items.length]), [
    ['Kemampuan Komunikasi dan Interaksi Sosial', 11],
    ['Regulasi Emosi', 7],
    ['Kemandirian (Activities of Daily Living/ADL)', 8],
    ['Kesiapan Akademik', 9],
    ['Persepsi Sensorik dan Kemampuan Motorik', 13],
  ])
  for (const question of questions) {
    assert.equal(question.optionsSource, 'template')
    assert.deepEqual(question.options.map((option) => option.value), [1, 2, 3, 4])
  }
  const descriptions = questions.flatMap((question) => question.options.map((option) => option.description))
  assert.equal(descriptions.filter(Boolean).length, 192)
  // Butir durasi berada di baris 7 tabel Regulasi Emosi dan memakai deskripsi durasinya sendiri.
  const calmDown = perCategory[1][1][6]
  assert.match(calmDown.questionText, /^Setelah tantrum, berapa lama/)
  assert.match(calmDown.options[0].description, /lebih dari 30 menit/)
  assert.match(calmDown.options[3].description, /kurang dari 5 menit/)
  // Profil cara komunikasi adalah informasi pendukung, bukan butir berskor.
  assert.ok(questions.every((question) => !/profil cara komunikasi/i.test(question.questionText)))

  // Nilai di luar opsi butir ditolak oleh store dan oleh API.
  const [first] = questions
  for (const value of [0, 5, 2.5, '3']) assert.equal(flow.setAnswer(first.id, value), false)
  assert.equal(flow.setAnswer('butir-lain', 3), false)
  assert.equal(flow.answeredCount, 0)
  await assert.rejects(
    assessments.submitAnswers(attempt.id, { answers: [{ questionId: first.id, answer: 5 }] }),
    (error) => error.status === 422,
  )
  for (const question of questions) assert.equal(flow.setAnswer(question.id, 4), true)
  assert.equal(flow.setAnswer(first.id, 1), true)
  assert.equal(flow.getAnswer(first.id), 1)
  assert.equal(flow.allAnswered, true)

  // Opsi cacat dari API: butir tidak bisa dijawab atau dikirim sampai pilihan dimuat ulang.
  let patch = (question, index) => (index ? question : { ...question, options: [] })
  api.defaults.adapter = async (config) => {
    const response = await adapter(config)
    if (config.method === 'get' && config.url.startsWith('/assessments/attempt/')) {
      const detail = response.data.data
      response.data = { data: { ...detail, questions: detail.questions.map(patch) } }
    }
    return response
  }
  await flow.reloadQuestions()
  assert.equal(flow.questions[0].optionsSource, 'invalid')
  assert.equal(flow.setAnswer(first.id, 2), false)
  assert.equal(flow.answeredCount, 47)
  assert.equal(flow.allAnswered, false)
  await assert.rejects(flow.submitAssessment(), /Lengkapi semua jawaban/)
  // Pertanyaan dari template lain ditolak dan daftar pertanyaan tidak diganti.
  patch = (question) => ({ ...question, assessmentId: 'template-lain' })
  await assert.rejects(flow.reloadQuestions(), /tidak sesuai dengan template/)
  assert.equal(flow.questions[0].optionsSource, 'invalid')
  // Setelah opsi kembali utuh, jawaban yang sudah dipilih tetap dipakai.
  patch = (question) => question
  await flow.reloadQuestions()
  api.defaults.adapter = adapter
  assert.equal(flow.questions[0].optionsSource, 'template')
  assert.equal(flow.getAnswer(first.id), 1)
  assert.equal(flow.allAnswered, true)

  // Tanpa daftar opsi, butir mengikuti skala template lama. Daftar opsi yang cacat tidak bisa dijawab.
  const legacy = assessments.mapQuestion({ id: 'lama', questionText: 'Butir template lama' })
  assert.equal(legacy.optionsSource, 'legacy')
  assert.deepEqual(legacy.options.map((option) => option.value), [1, 2, 3, 4, 5])
  const malformed = [
    [],
    'opsi',
    [{ value: 1, description: '' }],
    [{ value: '1', description: 'Teks' }],
    [{ value: 1, description: 'A' }, { value: 1, description: 'B' }],
  ]
  for (const options of malformed) {
    const broken = assessments.mapQuestion({ id: 'cacat', options })
    assert.equal(broken.optionsSource, 'invalid')
    assert.equal(assessments.isValidAnswer(broken, 1), false)
  }

  const { id } = await flow.submitAssessment()
  assert.equal((await results.getResults()).length, 2)
  assert.equal((await results.getResult(id)).placement, 'Sekolah Inklusi')
  assert.equal((await getSchoolRecommendations(id)).length, 2)

  const pdf = new Blob(['%PDF-1.4'], { type: 'application/pdf' })
  api.defaults.adapter = async (config) => {
    assert.equal(config.responseType, 'blob')
    if (config.url.endsWith('/missing/pdf')) {
      const data = new Blob([JSON.stringify({ error: { code: 'NOT_FOUND' } })], { type: 'application/json' })
      throw { config, response: { status: 404, data } }
    }
    const data = config.url.endsWith('/wrong-format/pdf') ? new Blob(['{}'], { type: 'application/json' }) : pdf
    return { config, status: 200, statusText: 'OK', headers: {}, data }
  }
  try {
    assert.equal(await results.downloadResultPdf(id), pdf)
    await assert.rejects(results.downloadResultPdf('missing'), (error) => error.status === 404 && error.code === 'NOT_FOUND')
    await assert.rejects(results.downloadResultPdf('wrong-format'), (error) => error.message === 'Server tidak mengirim dokumen PDF.')
  } finally {
    api.defaults.adapter = adapter
  }

  await auth.logout()
  assert.equal(auth.isAuthenticated, false)
  assert.equal(storage.has('lentera_token'), false)
  await auth.register({ phoneNumber: '081222222222', password: 'contoh123' })
  assert.equal(auth.isAuthenticated, true)
  assert.equal((await children.getChildren()).length, 0)
  assert.equal((await results.getResults()).length, 0)
  await assert.rejects(results.getResult(id), (error) => error.status === 404)
  console.log('Alur mock: bearer, profil, attempt, 48 butir berskala 1–4, opsi cacat, cooldown, hasil, PDF dan logout lulus.')
} finally {
  await server.close()
}
