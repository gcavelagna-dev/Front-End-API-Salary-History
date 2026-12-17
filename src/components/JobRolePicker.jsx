import { Check } from 'lucide-react'
import { jobRoles } from '../lib/jobRoles'

export default function JobRolePicker({ value, onChange, currentRole, disabled = false }) {
  const departments = jobRoles.reduce((groups, role) => {
    if (!groups[role.department]) groups[role.department] = []
    groups[role.department].push(role)
    return groups
  }, {})

  return (
    <div className="job-role-groups">
      {Object.entries(departments).map(([department, roles]) => (
        <fieldset className="job-role-group" key={department}>
          <legend>{department}</legend>
          <div className="job-role-options">
            {roles.map((role) => {
              const isCurrent = role.value === currentRole
              const isSelected = role.value === value
              return (
                <button
                  type="button"
                  key={role.value}
                  className={`job-role-option${isCurrent ? ' current' : ''}${isSelected ? ' selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => onChange(role.value)}
                  disabled={disabled}
                >
                  <span className="job-role-option-title">{role.label}</span>
                  <span className="job-role-option-meta">{role.seniority}</span>
                  {isCurrent ? (
                    <span className="job-role-current">
                      <Check size={14} aria-hidden="true" />
                      Current
                    </span>
                  ) : null}
                </button>
              )
            })}
          </div>
        </fieldset>
      ))}
    </div>
  )
}
