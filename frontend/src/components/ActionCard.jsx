import { useState } from 'react'

export default function ActionCard({ title, fields, buttonLabel, buttonColor = '#534ab7', onSubmit, loading, ownerOnly }) {
  const [values, setValues] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(values)
    setValues({})
  }

  return (
    <div style={{
      background: '#1a1a2e',
      border: '1px solid #2d2d4e',
      borderRadius: '12px',
      padding: '1.25rem'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1rem'
      }}>
        <h3 style={{ fontSize: '14px', fontWeight: '500', color: '#e2e8f0' }}>
          {title}
        </h3>
        {ownerOnly && (
          <span style={{
            fontSize: '11px',
            padding: '2px 8px',
            borderRadius: '20px',
            background: '#534ab722',
            color: '#afa9ec',
            border: '1px solid #534ab744'
          }}>
            Owner only
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        {fields.map(field => (
          <div key={field.name} style={{ marginBottom: '10px' }}>
            <label style={{
              fontSize: '12px',
              color: '#6b7280',
              display: 'block',
              marginBottom: '5px'
            }}>
              {field.label}
            </label>
            <input
              type="text"
              placeholder={field.placeholder}
              value={values[field.name] || ''}
              onChange={e => setValues(v => ({ ...v, [field.name]: e.target.value }))}
              required
              style={{
                width: '100%',
                height: '38px',
                padding: '0 12px',
                background: '#0f0f1a',
                border: '1px solid #2d2d4e',
                borderRadius: '8px',
                color: '#e2e8f0',
                fontSize: '13px',
                outline: 'none'
              }}
            />
          </div>
        ))}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            height: '38px',
            background: loading ? '#2d2d4e' : buttonColor,
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: '500',
            cursor: loading ? 'not-allowed' : 'pointer',
            marginTop: '4px',
            transition: 'opacity 0.15s'
          }}
        >
          {loading ? 'Waiting for confirmation...' : buttonLabel}
        </button>
      </form>
    </div>
  )
}