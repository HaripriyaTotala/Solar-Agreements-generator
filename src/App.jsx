import { useMemo, useState } from 'react'
import './App.css'

function Welcome({ onNavigate }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 to-indigo-50 px-4">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-8 border border-slate-200">
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Agreements Generator</h1>
          <p className="mt-2 text-slate-600">Create polished PDFs from official templates</p>
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button onClick={() => onNavigate('vendor')} className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 text-left shadow hover:shadow-lg transition">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-50 to-sky-50 opacity-0 group-hover:opacity-100 transition"/>
            <div className="relative">
              <h2 className="text-xl font-semibold text-slate-900">Vendor Agreement</h2>
              <p className="mt-1 text-slate-600 text-sm">Auto-fill template and download as PDF</p>
            </div>
          </button>
          <button onClick={() => onNavigate('netmeter')} className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 text-left shadow hover:shadow-lg transition">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-50 to-lime-50 opacity-0 group-hover:opacity-100 transition"/>
            <div className="relative">
              <h2 className="text-xl font-semibold text-slate-900">Net Metering Agreement</h2>
              <p className="mt-1 text-slate-600 text-sm">Auto-fill template and download as PDF</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

function VendorForm({ onBack }) {
  const [form, setForm] = useState({ name: '', date: '', address: '' })
  const isValid = useMemo(() => form.name && form.date && form.address, [form])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const generatePdf = async () => {
    try {
      const { generateVendorAgreementPdf } = await import('./utils/pdfVendor')
      await generateVendorAgreementPdf(form)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Error generating PDF. Please check the console for details.')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Vendor Agreement</h1>
          <button className="text-slate-600 hover:text-slate-900" onClick={onBack}>Back</button>
        </div>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Name</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Enter full name" className="mt-1 w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Date</label>
                <input type="date" name="date" value={form.date} onChange={handleChange} className="mt-1 w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Address</label>
                <textarea name="address" value={form.address} onChange={handleChange} rows="4" placeholder="Enter address" className="mt-1 w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500" />
              </div>
              <button onClick={generatePdf} disabled={!isValid} className="w-full rounded-lg bg-indigo-600 text-white py-2.5 font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700">Download PDF</button>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow">
            <p className="text-sm text-slate-600">The generated PDF will match the provided vendor agreement template with your details placed in the correct positions on each page.</p>
            <ul className="list-disc pl-5 mt-3 text-sm text-slate-700 space-y-1">
              <li>Name, Date, and Address auto-filled</li>
              <li>Exact layout preserved using background images</li>
              <li>Multi-page PDF export</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function NetMeteringForm({ onBack }) {
  const [form, setForm] = useState({ name: '', date: '', address: '', uscNumber: '' })
  const isValid = useMemo(() => form.name && form.date && form.address && form.uscNumber, [form])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const generatePdf = async () => {
    try {
      const { generateNetMeteringAgreementPdf } = await import('./utils/pdfNetMetering')
      await generateNetMeteringAgreementPdf(form)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Error generating PDF. Please check the console for details.')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Net Metering Agreement</h1>
          <button className="text-slate-600 hover:text-slate-900" onClick={onBack}>Back</button>
        </div>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Name</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Enter full name" className="mt-1 w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Date</label>
                <input type="date" name="date" value={form.date} onChange={handleChange} className="mt-1 w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Address</label>
                <textarea name="address" value={form.address} onChange={handleChange} rows="4" placeholder="Enter address" className="mt-1 w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">USC Number</label>
                <input name="uscNumber" value={form.uscNumber} onChange={handleChange} placeholder="Enter USC Number" className="mt-1 w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500" />
              </div>
              <button onClick={generatePdf} disabled={!isValid} className="w-full rounded-lg bg-emerald-600 text-white py-2.5 font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-emerald-700">Download PDF</button>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow">
            <p className="text-sm text-slate-600">The generated PDF will match the provided net metering agreement template with your details placed in the correct positions on each page.</p>
            <ul className="list-disc pl-5 mt-3 text-sm text-slate-700 space-y-1">
              <li>Name, Date, Address, and USC Number auto-filled</li>
              <li>Exact layout matching the template</li>
              <li>5-page PDF export</li>
              <li>All sections and clauses included</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [route, setRoute] = useState('home')
  return route === 'home' ? (
    <Welcome onNavigate={setRoute} />
  ) : route === 'vendor' ? (
    <VendorForm onBack={() => setRoute('home')} />
  ) : route === 'netmeter' ? (
    <NetMeteringForm onBack={() => setRoute('home')} />
  ) : (
    <div className="min-h-screen flex items-center justify-center">
      <button className="underline" onClick={() => setRoute('home')}>Back</button>
    </div>
  )
}

export default App
