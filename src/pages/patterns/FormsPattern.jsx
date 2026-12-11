import { useState } from 'react'
import Badge from '../../components/Badge/Badge'
import Button from '../../components/Button/Button'
import CodeBlock from '../../components/docs/CodeBlock'
import DocPage from '../../components/docs/DocPage'
import Input from '../../components/Input/Input'
import Select from '../../components/Select/Select'
import useToast from '../../context/useToast'
import styles from './FormsPattern.module.css'

const roleOptions = [
  { value: 'designer', label: 'Product designer' },
  { value: 'engineer', label: 'Frontend engineer' },
  { value: 'pm', label: 'Product manager' },
]

const formCode = `const [values, setValues] = useState({ name: '', email: '', role: '' })
const [errors, setErrors] = useState({})

const handleSubmit = (event) => {
  event.preventDefault()
  const nextErrors = validate(values)
  setErrors(nextErrors)
  if (Object.keys(nextErrors).length === 0) {
    addToast({ title: 'Submitted', variant: 'success' })
  }
}

<form onSubmit={handleSubmit} noValidate>
  <Input
    label="Full name"
    value={values.name}
    error={errors.name}
    onChange={update('name')}
    required
  />
  <Input
    label="Work email"
    type="email"
    value={values.email}
    error={errors.email}
    onChange={update('email')}
    required
  />
  <Select
    label="Role"
    options={roles}
    value={values.role}
    error={errors.role}
    onChange={update('role')}
    required
  />
  <Button type="submit">Create account</Button>
</form>`

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!values.role) errors.role = 'Choose a team role.'
  return errors
}

export default function FormsPattern() {
  const [values, setValues] = useState({ name: '', email: '', role: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const { addToast } = useToast()

  const update = (field) => (event) => {
    const value = event.target.value
    const nextValues = { ...values, [field]: value }
    setValues(nextValues)
    setSubmitted(false)

    if (errors[field]) {
      const nextErrors = validate(nextValues)
      setErrors((previous) => ({
        ...previous,
        [field]: nextErrors[field] ?? '',
      }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const valid = Object.keys(nextErrors).length === 0
    setSubmitted(valid)

    if (valid) {
      addToast({
        title: 'Account created',
        message: `Welcome, ${values.name.trim()}.`,
        variant: 'success',
      })
    }
  }

  const handleReset = () => {
    setValues({ name: '', email: '', role: '' })
    setErrors({})
    setSubmitted(false)
  }

  const errorCount = Object.values(errors).filter(Boolean).length

  return (
    <DocPage
      eyebrow="Patterns / Forms"
      title="Forms"
      description="A composition pattern, not a component: labels above fields, validation on submit, errors that clear as you fix them, and a success state that closes the loop."
      meta={
        <>
          <Badge variant="brand">Pattern</Badge>
          <Badge>Composed</Badge>
          <Badge variant="success" dot>
            NoValidate + custom checks
          </Badge>
        </>
      }
      toc={[
        { id: 'example', label: 'Live example' },
        { id: 'code', label: 'Composition' },
        { id: 'validation', label: 'Validation rules' },
        { id: 'layout', label: 'Layout' },
        { id: 'accessibility', label: 'Accessibility' },
      ]}
    >
      <section id="example" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Example</span>
          <h2 className="sectionTitle">A complete form</h2>
          <p className="sectionDesc">
            Submit empty to see all errors, then fix each field: an error clears
            only when that field becomes valid.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {submitted ? (
            <div className={styles.success} role="status">
              <span className={styles.successMark} aria-hidden="true">
                ✓
              </span>
              <div>
                <h3 className={styles.successTitle}>Account created</h3>
                <p className={styles.successText}>
                  Submitted as <strong>{values.email}</strong> with the role{' '}
                  <strong>{values.role}</strong>.
                </p>
              </div>
              <Button variant="secondary" size="sm" onClick={handleReset}>
                Start over
              </Button>
            </div>
          ) : (
            <>
              {errorCount > 0 && (
                <div className={styles.summary} role="alert">
                  <strong>
                    {errorCount} {errorCount === 1 ? 'field needs' : 'fields need'}{' '}
                    attention
                  </strong>
                  <ul>
                    {errors.name && (
                      <li>
                        <a href="#field-name">Full name: {errors.name}</a>
                      </li>
                    )}
                    {errors.email && (
                      <li>
                        <a href="#field-email">Work email: {errors.email}</a>
                      </li>
                    )}
                    {errors.role && (
                      <li>
                        <a href="#field-role">Role: {errors.role}</a>
                      </li>
                    )}
                  </ul>
                </div>
              )}

              <div className={styles.grid}>
                <Input
                  id="field-name"
                  label="Full name"
                  placeholder="Amina Rahman"
                  autoComplete="name"
                  value={values.name}
                  onChange={update('name')}
                  error={errors.name}
                  required
                />
                <Input
                  id="field-email"
                  label="Work email"
                  type="email"
                  placeholder="amina@studio.dev"
                  autoComplete="email"
                  value={values.email}
                  onChange={update('email')}
                  error={errors.email}
                  helperText="Used for sign-in only."
                  required
                />
              </div>

              <Select
                id="field-role"
                label="Team role"
                options={roleOptions}
                placeholder="Choose a role"
                value={values.role}
                onChange={update('role')}
                error={errors.role}
                required
              />

              <div className={styles.actions}>
                <Button type="submit">Create account</Button>
                <Button type="button" variant="ghost" onClick={handleReset}>
                  Reset
                </Button>
              </div>
            </>
          )}
        </form>
      </section>

      <section id="code" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Composition</span>
          <h2 className="sectionTitle">The shape of it</h2>
        </div>
        <CodeBlock code={formCode} filename="SignupForm.jsx" />
      </section>

      <section id="validation" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Validation</span>
          <h2 className="sectionTitle">When to say what</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              <strong>Validate on submit, not on every keystroke.</strong> Nobody
              wants to be told their email is invalid after the first letter.
            </li>
            <li>
              <strong>Clear errors as they are fixed.</strong> Re-validate the
              field on change only once it is already in an error state.
            </li>
            <li>
              <strong>Use <code>noValidate</code></strong> and own the messages,
              so errors match the design system instead of the browser bubble.
            </li>
            <li>
              <strong>Keep the error summary first.</strong> A summary with links
              to each field helps keyboard and screen-reader users most.
            </li>
            <li>
              <strong>Confirm success in the same place.</strong> Replace the
              form with a success state rather than leaving a stale form on screen.
            </li>
          </ul>
        </div>
      </section>

      <section id="layout" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Layout</span>
          <h2 className="sectionTitle">One column by default</h2>
        </div>

        <div className="prose">
          <p>
            Short fields can pair on wide screens (name + email), but every field
            keeps a full-width label and a minimum 44px control. On narrow
            viewports the grid collapses to a single column. Actions sit below
            the fields, aligned left, with the primary action first.
          </p>
        </div>
      </section>

      <section id="accessibility" className="section">
        <div className="sectionHead">
          <span className="kicker">05 · Accessibility</span>
          <h2 className="sectionTitle">What this pattern gets right</h2>
        </div>

        <div className="prose">
          <ul>
            <li>Every field has a persistent visible label - no placeholder-only inputs.</li>
            <li>
              Errors are announced (<code>role=&quot;alert&quot;</code>), linked
              with <code>aria-describedby</code>, and summarized with anchor
              links.
            </li>
            <li>
              <code>required</code> is conveyed natively; the summary and inline
              messages say why validation failed.
            </li>
            <li>
              The success state is a <code>status</code> region with a clear next
              action.
            </li>
            <li>
              Autocomplete hints (<code>name</code>, <code>email</code>) help
              password managers and assistive tech.
            </li>
          </ul>
        </div>
      </section>
    </DocPage>
  )
}
