import { Fieldset } from '../../src/Fieldset/Fieldset.jsx'
import { Field } from '../../src/Field/Field.jsx'
import { Input } from '../../src/Input/Input.jsx'
import '../../src/styles/index.css'

export function FieldsetShowcase() {
  return (
    <div>
      <h1>Fieldset</h1>
      <p>
        Groups related form fields inside a bordered card with optional helper text.
      </p>

      <h2>Basic</h2>
      <p>Group related fields together.</p>
      <Fieldset helper="Choose how you would like to receive your order.">
        <Field label="Full Name">
          <Input placeholder="John Doe" />
        </Field>
        <Field label="Email">
          <Input placeholder="you@example.com" type="email" />
        </Field>
        <Field label="Shipping Method" compact>
          <Input placeholder="Standard / Express" />
        </Field>
      </Fieldset>

      <h2>Without Helper</h2>
      <Fieldset>
        <Field label="City">
          <Input placeholder="Taipei" />
        </Field>
        <Field label="Postal Code">
          <Input placeholder="100" />
        </Field>
      </Fieldset>
    </div>
  )
}
