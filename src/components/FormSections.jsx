import Field from './Field.jsx'
import { GENDERS, STATES, YEARS } from '../data/mockData.js'
import { today } from '../utils/helpers.js'

export function PersonalFields(props) {
  return (
    <div className="grid form-grid">
      <Field {...props} name="name" label="Full Name" autoComplete="name" />
      <Field {...props} name="email" label="Email" type="email" autoComplete="email" />
      <Field {...props} name="phone" label="Phone Number" type="tel" autoComplete="tel" />
      <Field {...props} name="dob" label="Date of Birth" type="date" max={today()} />
      <Field {...props} name="gender" label="Gender" options={GENDERS} />
      <Field {...props} name="state" label="State" options={STATES} />
      <Field {...props} name="city" label="City" />
      <Field {...props} name="address" label="Address" textarea full />
    </div>
  )
}

export function AcademicFields(props) {
  return (
    <div className="grid form-grid">
      <Field {...props} name="tenth" label="10th Percentage" type="number" min="0" max="100" step="0.01" />
      <Field {...props} name="twelfth" label="12th Percentage" type="number" min="0" max="100" step="0.01" />
      <Field {...props} name="school" label="Previous School" />
      <Field {...props} name="year" label="Academic Year" options={YEARS} />
    </div>
  )
}
