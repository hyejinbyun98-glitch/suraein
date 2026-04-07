import { useState } from 'react'
import PersonalInfo from './components/PersonalInfo'
import BodySelector from './components/BodySelector'
import PainDetails from './components/PainDetails'
import TreatmentSelector from './components/TreatmentSelector'
import Summary from './components/Summary'
import './App.css'

const STEPS = ['인적 정보', '통증 부위', '통증 상세', '치료 항목', '최종 확인']

const initialState = {
  name: '',
  birthDate: '',
  phone: '',
  visitDate: new Date().toISOString().split('T')[0],
  painAreas: [],
  painIntensity: 5,
  painDuration: '',
  painTypes: [],
  memo: '',
  treatments: [],
}

export default function App() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(initialState)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const updateForm = (fields) => setForm((prev) => ({ ...prev, ...fields }))

  const validateStep = () => {
    const e = {}
    if (step === 0) {
      if (!form.name.trim()) e.name = '이름을 입력해 주세요.'
      if (!form.birthDate) e.birthDate = '생년월일을 입력해 주세요.'
      if (!form.phone.trim()) e.phone = '연락처를 입력해 주세요.'
      if (!form.visitDate) e.visitDate = '방문일을 입력해 주세요.'
    }
    if (step === 1 && form.painAreas.length === 0) {
      e.painAreas = '통증 부위를 하나 이상 선택해 주세요.'
    }
    if (step === 2) {
      if (!form.painDuration.trim()) e.painDuration = '증상 기간을 입력해 주세요.'
      if (form.painTypes.length === 0) e.painTypes = '통증 유형을 하나 이상 선택해 주세요.'
    }
    if (step === 3 && form.treatments.length === 0) {
      e.treatments = '치료 항목을 하나 이상 선택해 주세요.'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNext = () => {
    if (!validateStep()) return
    setErrors({})
    setStep((s) => s + 1)
  }

  const handleBack = () => {
    setErrors({})
    setStep((s) => s - 1)
  }

  const handleSubmit = () => {
    setSubmitted(true)
  }

  const handleReset = () => {
    setForm(initialState)
    setStep(0)
    setSubmitted(false)
    setErrors({})
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">한의원 기본 문진표</h1>

        <div className="step-progress-bar-wrap">
          <div
            className="step-progress-bar-fill"
            style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
          />
        </div>

        <div className="step-indicator">
          {STEPS.map((label, i) => (
            <div
              key={i}
              className={`step-item ${i === step ? 'active' : i < step ? 'done' : ''}`}
            >
              <div className="step-circle">
                {i < step ? '✓' : i + 1}
              </div>
              <span className="step-label">{label}</span>
            </div>
          ))}
        </div>
      </header>

      <main className="app-main">
        {!submitted ? (
          <>
            {step === 0 && <PersonalInfo form={form} updateForm={updateForm} errors={errors} />}
            {step === 1 && <BodySelector form={form} updateForm={updateForm} errors={errors} />}
            {step === 2 && <PainDetails form={form} updateForm={updateForm} errors={errors} />}
            {step === 3 && <TreatmentSelector form={form} updateForm={updateForm} errors={errors} />}
            {step === 4 && <Summary form={form} />}
          </>
        ) : (
          <div className="submit-complete">
            <div className="complete-icon">✓</div>
            <h2 className="complete-title">문진 접수 완료!</h2>
            <p className="complete-desc">잠시 후 원장님께서 확인하겠습니다.</p>

            <details className="json-viewer">
              <summary>JSON 데이터 확인</summary>
              <pre>{JSON.stringify(form, null, 2)}</pre>
            </details>

            <button className="btn btn-primary" onClick={handleReset}>
              처음으로 돌아가기
            </button>
          </div>
        )}
      </main>

      {!submitted && (
        <div className="nav-buttons">
          {step > 0 && (
            <button className="btn btn-secondary" onClick={handleBack}>
              ← 이전
            </button>
          )}
          {step < STEPS.length - 1 ? (
            <button className="btn btn-primary" onClick={handleNext}>
              다음 →
            </button>
          ) : (
            <button className="btn btn-submit" onClick={handleSubmit}>
              접수하기
            </button>
          )}
        </div>
      )}

      <footer className="app-footer">
        자세한 상담은 원장님과 진행해 주세요.
      </footer>
    </div>
  )
}
