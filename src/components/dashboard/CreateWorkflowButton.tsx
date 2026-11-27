import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Plus } from 'lucide-react';
import { useDemo } from '../../contexts/DemoContext';
import { Button } from '../ui/Button';
import { Modal } from '../overlays/Modal';

const categories = ['Request intake', 'Approval routing', 'Document validation', 'Billing operations'] as const;

/** Main call to action. The form validates locally, then closes with demo-only toast feedback. */
export function CreateWorkflowButton() {
  const { notify } = useDemo();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<string>(categories[0]);
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const formId = useId();
  const errorId = useId();

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => nameRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  const close = () => setOpen(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Enter a workflow name to draft the demo.');
      nameRef.current?.focus();
      return;
    }

    notify(`Demo workflow drafted: “${trimmed}”. Nothing was deployed or saved.`, 'success');
    setName('');
    setCategory(categories[0]);
    setDescription('');
    setError(null);
    setOpen(false);
  };

  return (
    <>
      <Button icon={<Plus aria-hidden="true" />} onClick={() => setOpen(true)}>
        Create Workflow
      </Button>
      <Modal
        open={open}
        onClose={close}
        title="Create workflow"
        description="Draft a workflow for this frontend demo. Validation and feedback are local; nothing is saved or deployed."
        body={
          <form id={formId} className="workflow-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor={`${formId}-name`}>Workflow name</label>
              <input
                ref={nameRef}
                id={`${formId}-name`}
                className="form-control"
                type="text"
                value={name}
                placeholder="e.g. Vendor onboarding"
                required
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? errorId : undefined}
                onChange={(event) => {
                  setName(event.target.value);
                  if (error) setError(null);
                }}
              />
              {error && (
                <p id={errorId} className="form-error" role="alert">
                  {error}
                </p>
              )}
            </div>
            <div className="form-field">
              <label htmlFor={`${formId}-category`}>Category / trigger</label>
              <select
                id={`${formId}-category`}
                className="form-control"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {categories.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor={`${formId}-description`}>
                Short description <span className="form-optional">(optional)</span>
              </label>
              <textarea
                id={`${formId}-description`}
                className="form-control form-control--textarea"
                rows={3}
                value={description}
                placeholder="What should this workflow do?"
                onChange={(event) => setDescription(event.target.value)}
              />
            </div>
          </form>
        }
      >
        <Button variant="secondary" onClick={close}>
          Cancel
        </Button>
        <Button type="submit" form={formId}>
          Create draft
        </Button>
      </Modal>
    </>
  );
}
