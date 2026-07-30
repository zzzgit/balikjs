import { Field } from '../../src/Field/Field.jsx'
import { Input } from '../../src/Input/Input.jsx'
import { Textarea } from '../../src/Textarea/Textarea.jsx'
import '../../src/styles/index.css'

export function FieldShowcase() {
  return (
    <div>
      <h1>Field</h1>
      <p>
        Form field layout primitive. Associates a label, input, and feedback text via simple props.
        Compact mode lays the label and input out on a single row.
      </p>

      <h2>Basic</h2>
      <p>Label + Input via the <code>label</code> prop.</p>
      <Field label="Username" helper="Your public display name.">
        <Input placeholder="Enter username" />
      </Field>

      <h2>With Error</h2>
      <p>Error state via the <code>error</code> prop.</p>
      <Field label="Email" error="Please enter a valid email address.">
        <Input placeholder="Enter email" />
      </Field>

      <h2>Required</h2>
      <p>Required indicator via the <code>required</code> prop.</p>
      <Field label="Password" required helper="At least 8 characters, including a number.">
        <Input type="password" placeholder="Enter password" />
      </Field>

      <h2>With Textarea</h2>
      <Field label="Bio" helper="Brief description for your profile.">
        <Textarea placeholder="Tell us about yourself" />
      </Field>

      <h2>Compact</h2>
      <p>Label and input on a single row.</p>
      <Field label="Email" compact>
        <Input placeholder="you@example.com" type="email" />
      </Field>

      <h2>Compact with Error</h2>
      <Field label="Password" error="Too short" compact>
        <Input type="password" placeholder="••••••••" />
      </Field>
    </div>
  )
}
