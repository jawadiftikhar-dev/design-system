import { useRef, useState } from 'react'
import Badge from '../../components/Badge/Badge'
import Button from '../../components/Button/Button'
import DocPage from '../../components/docs/DocPage'
import Example from '../../components/docs/Example'
import Input from '../../components/Input/Input'
import Modal from '../../components/Modal/Modal'
import PropsTable from '../../components/docs/PropsTable'
import useToast from '../../context/useToast'

const basicCode = `const [open, setOpen] = useState(false)

<Button onClick={() => setOpen(true)}>Open dialog</Button>

<Modal
  isOpen={open}
  onClose={() => setOpen(false)}
  title="About this dialog"
  description="Escape and the backdrop both close it."
  footer={<Button onClick={() => setOpen(false)}>Close</Button>}
>
  Focus is trapped while open and restored when it closes.
</Modal>`

const confirmCode = `const cancelRef = useRef(null)

<Modal
  isOpen={open}
  onClose={close}
  title="Delete draft?"
  size="sm"
  initialFocusRef={cancelRef}
  footer={
    <>
      <Button ref={cancelRef} onClick={close}>Cancel</Button>
      <Button error onClick={deleteDraft}>Delete</Button>
    </>
  }
/>`

const props = [
  { name: 'isOpen', type: 'boolean', required: true, description: 'Controls visibility; returns null when false.' },
  { name: 'onClose', type: '() => void', required: true, description: 'Called on Escape, backdrop click, or the close button.' },
  { name: 'title', type: 'ReactNode', description: 'Heading and accessible name (aria-labelledby).' },
  { name: 'label', type: 'string', description: 'Accessible name when no title is rendered.' },
  { name: 'description', type: 'ReactNode', description: 'Subtext linked with aria-describedby.' },
  { name: 'children', type: 'ReactNode', description: 'Dialog body content.' },
  { name: 'footer', type: 'ReactNode', description: 'Action row at the bottom.' },
  { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Maximum dialog width.' },
  { name: 'closeOnBackdrop', type: 'boolean', default: 'true', description: 'Whether a backdrop click closes the dialog.' },
  { name: 'showCloseButton', type: 'boolean', default: 'true', description: 'Renders the header close control.' },
  { name: 'initialFocusRef', type: 'RefObject', description: 'Where to move focus on open; use Cancel for destructive dialogs.' },
]

export default function ModalPage() {
  const [infoOpen, setInfoOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [note, setNote] = useState('')
  const cancelRef = useRef(null)
  const { addToast } = useToast()

  return (
    <DocPage
      eyebrow="Components / Modal"
      title="Modal"
      description="A portaled dialog with a focus trap, background inertness, scroll locking, Escape handling, and focus restoration to the trigger."
      meta={
        <>
          <Badge variant="success" dot>
            Stable
          </Badge>
          <Badge>role=&quot;dialog&quot;</Badge>
          <Badge>Focus managed</Badge>
        </>
      }
      toc={[
        { id: 'basic', label: 'Basic dialog' },
        { id: 'confirm', label: 'Destructive confirm' },
        { id: 'form', label: 'Form dialog' },
        { id: 'props', label: 'Props' },
        { id: 'accessibility', label: 'Accessibility' },
      ]}
    >
      <section id="basic" className="section">
        <div className="sectionHead">
          <span className="kicker">01 · Basic</span>
          <h2 className="sectionTitle">Open, read, close</h2>
          <p className="sectionDesc">
            Focus lands on the close button by default. Tab cycles inside. Escape
            and backdrop clicks close, and focus returns to the trigger.
          </p>
        </div>

        <Example code={basicCode}>
          <Button onClick={() => setInfoOpen(true)}>Open dialog</Button>
        </Example>
      </section>

      <section id="confirm" className="section">
        <div className="sectionHead">
          <span className="kicker">02 · Confirm</span>
          <h2 className="sectionTitle">Destructive actions</h2>
          <p className="sectionDesc">
            Pass <code>initialFocusRef</code> pointing at Cancel so Enter never
            deletes by accident.
          </p>
        </div>

        <Example code={confirmCode}>
          <Button error onClick={() => setConfirmOpen(true)}>
            Delete draft
          </Button>
        </Example>
      </section>

      <section id="form" className="section">
        <div className="sectionHead">
          <span className="kicker">03 · Form</span>
          <h2 className="sectionTitle">Interactive content</h2>
          <p className="sectionDesc">
            The trap queries focusable elements on every Tab, so inputs and
            conditionally enabled controls stay reachable.
          </p>
        </div>

        <Example>
          <Button variant="secondary" onClick={() => setFormOpen(true)}>
            Add release note
          </Button>
        </Example>
      </section>

      <section id="props" className="section">
        <div className="sectionHead">
          <span className="kicker">04 · Props</span>
          <h2 className="sectionTitle">API</h2>
        </div>

        <PropsTable rows={props} caption="Modal" />
      </section>

      <section id="accessibility" className="section">
        <div className="sectionHead">
          <span className="kicker">05 · Accessibility</span>
          <h2 className="sectionTitle">What is guaranteed</h2>
        </div>

        <div className="prose">
          <ul>
            <li>
              <code>role=&quot;dialog&quot;</code> with{' '}
              <code>aria-modal=&quot;true&quot;</code>, labelled by the title (or
              a <code>label</code>), described by the description.
            </li>
            <li>
              The app root is marked <code>inert</code> while open, so background
              content is unreachable by keyboard and assistive tech.
            </li>
            <li>
              Tab and Shift+Tab cycle within the dialog; focus is restored to the
              trigger on close.
            </li>
            <li>
              Background scrolling is locked and restored to its previous value.
            </li>
            <li>
              For destructive confirmations, focus the safest action first with{' '}
              <code>initialFocusRef</code>.
            </li>
          </ul>
        </div>
      </section>

      <Modal
        isOpen={infoOpen}
        onClose={() => setInfoOpen(false)}
        title="About this dialog"
        description="Escape and the backdrop both close it."
        footer={
          <>
            <Button variant="ghost" onClick={() => setInfoOpen(false)}>
              Close
            </Button>
            <Button
              onClick={() => {
                setInfoOpen(false)
                addToast({
                  title: 'Acknowledged',
                  message: 'Focus returned to the trigger.',
                  variant: 'info',
                })
              }}
            >
              Got it
            </Button>
          </>
        }
      >
        <p>
          Focus is trapped while the dialog is open and restored to the element
          that opened it when it closes. The header close button receives focus
          first by default.
        </p>
      </Modal>

      <Modal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Delete draft?"
        description="This action cannot be undone."
        size="sm"
        initialFocusRef={cancelRef}
        footer={
          <>
            <Button ref={cancelRef} variant="secondary" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button
              error
              onClick={() => {
                setConfirmOpen(false)
                addToast({
                  title: 'Draft deleted',
                  message: 'The selected draft was removed.',
                  variant: 'error',
                })
              }}
            >
              Delete
            </Button>
          </>
        }
      >
        <p>
          Initial focus is on <strong>Cancel</strong>, not the destructive
          action.
        </p>
      </Modal>

      <Modal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        title="Add release note"
        description="Saved to the local changelog."
        footer={
          <>
            <Button variant="ghost" onClick={() => setFormOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setFormOpen(false)
                addToast({
                  title: 'Note saved',
                  message: note.trim()
                    ? `Saved: “${note.trim()}”`
                    : 'Empty release note saved.',
                  variant: 'success',
                })
                setNote('')
              }}
            >
              Save note
            </Button>
          </>
        }
      >
        <Input
          label="Release summary"
          placeholder="Added Card, Modal, and Toast pages"
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </Modal>
    </DocPage>
  )
}
