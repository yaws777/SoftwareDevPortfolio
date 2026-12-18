import { useState } from 'react'
import { MessageSquare, RotateCcw } from 'lucide-react'
import { card, primaryButton, secondaryButton } from '../ui.jsx'

// Fictional sample data. Batches are listed soonest-expiry first, as the clinic system does.
const startBatches = [
  { id: 'C', label: 'Batch C', expires: 'Nov 2026', stock: 5, expired: true },
  { id: 'A', label: 'Batch A', expires: 'Feb 2027', stock: 3 },
  { id: 'B', label: 'Batch B', expires: 'Sep 2027', stock: 20 },
]
const complaints = { Headache: 'Tension headache', Fever: 'Mild fever', 'Stomach ache': 'Indigestion' }
const steps = ['Check in', 'Consult & dispense', 'Check out', 'Done']
const field = 'min-h-11 w-full rounded-lg border border-control bg-surface px-3'
const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

export default function VisitSimulator() {
  const [step, setStep] = useState(0)
  const [batches, setBatches] = useState(startBatches)
  const [messages, setMessages] = useState([])
  const [complaint, setComplaint] = useState('Headache')
  const [batchId, setBatchId] = useState('A')
  const [qty, setQty] = useState(1)
  const [error, setError] = useState('')

  const send = (text) => setMessages((list) => [...list, text])

  const reset = () => {
    setStep(0)
    setBatches(startBatches)
    setMessages([])
    setQty(1)
    setBatchId('A')
    setError('')
  }

  const checkIn = () => {
    send(`Sample Student visited the clinic at ${now()}.`)
    setStep(1)
  }

  const consult = (e) => {
    e.preventDefault()
    const batch = batches.find((b) => b.id === batchId)
    const amount = Number(qty)
    if (!Number.isInteger(amount) || amount < 1) return setError('Enter a whole number of tablets.')
    // All or nothing: a failed stock check saves no part of the visit.
    if (amount > batch.stock) {
      return setError(`Insufficient stock quantity. Requested ${amount}, but only ${batch.stock} left. Nothing was saved.`)
    }
    setError('')
    setBatches(batches.map((b) => (b.id === batchId ? { ...b, stock: b.stock - amount } : b)))
    send(`Sample Student: complaint of ${complaint.toLowerCase()}. Assessment: ${complaints[complaint]}.`)
    setStep(2)
  }

  const checkOut = () => {
    send(`Sample Student left the clinic at ${now()}.`)
    setStep(3)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className={`${card} p-5`}>
        <ol aria-label="Visit steps" className="flex flex-wrap gap-2 text-sm">
          {steps.map((name, i) => (
            <li key={name} aria-current={i === step ? 'step' : undefined} className={`rounded-full border px-3 py-1 ${i === step ? 'border-saber font-semibold' : 'border-border text-muted'}`}>
              {i + 1}. {name}
            </li>
          ))}
        </ol>

        <div className="mt-5">
          {step === 0 && (
            <button type="button" onClick={checkIn} className={primaryButton}>
              Check in Sample Student
            </button>
          )}
          {step === 1 && (
            <form onSubmit={consult} noValidate className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                Complaint
                <select value={complaint} onChange={(e) => setComplaint(e.target.value)} className={`${field} mt-1`}>
                  {Object.keys(complaints).map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-semibold">
                Medicine batch
                <select value={batchId} onChange={(e) => setBatchId(e.target.value)} className={`${field} mt-1`}>
                  {batches.filter((b) => !b.expired && b.stock > 0).map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.label} (expires {b.expires}, {b.stock} left)
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-semibold">
                Tablets
                <input type="number" min="1" value={qty} onChange={(e) => setQty(e.target.value)} className={`${field} mt-1`} aria-describedby="dispense-error" />
              </label>
              <button type="submit" className={`${primaryButton} self-end`}>
                Save and dispense
              </button>
              <p id="dispense-error" role="alert" className="text-sm font-semibold sm:col-span-2">
                {error}
              </p>
            </form>
          )}
          {step === 2 && (
            <button type="button" onClick={checkOut} className={primaryButton}>
              Check out
            </button>
          )}
          {step === 3 && <p className="font-semibold text-heading">Visit complete. The guardian was told at every step.</p>}
        </div>

        <table className="mt-6 w-full text-left text-sm">
          <caption className="mb-2 text-left font-semibold">Paracetamol 500 mg inventory</caption>
          <thead className="text-muted">
            <tr>
              <th scope="col" className="py-1 font-medium">Batch</th>
              <th scope="col" className="font-medium">Expires</th>
              <th scope="col" className="font-medium">Stock</th>
              <th scope="col" className="font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {batches.map((b) => (
              <tr key={b.id} className="border-t border-border">
                <th scope="row" className="py-2 font-medium">{b.label}</th>
                <td>{b.expires}</td>
                <td>{b.stock}</td>
                <td>{b.expired ? 'Expired, not offered' : b.stock === 0 ? 'Out of stock' : b.stock <= 5 ? 'Low stock' : 'OK'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button type="button" onClick={reset} className={`${secondaryButton} mt-5`}>
          <RotateCcw className="size-4" aria-hidden="true" /> Reset
        </button>
      </div>

      <div className={`${card} p-5`}>
        <h3 className="flex items-center gap-2 font-semibold">
          <MessageSquare className="size-5 text-link" aria-hidden="true" /> Guardian’s phone
        </h3>
        <ul aria-live="polite" className="mt-4 space-y-3">
          {messages.map((text, i) => (
            <li key={i} className="pop-in rounded-2xl rounded-bl-sm border border-border p-3 text-sm">
              {text}
            </li>
          ))}
        </ul>
        {!messages.length && <p className="text-sm text-muted">No messages yet. Check the student in.</p>}
      </div>
    </div>
  )
}
