import React from 'react'
import { FieldError } from 'react-hook-form'

interface DataLabelProps {
  children: React.ReactNode
  htmlFor: string
  labelText: string
  errorInfo?: FieldError | { message?: string }
  className?: string
}

export const DataLabel: React.FC<DataLabelProps> = ({
  children,
  htmlFor,
  labelText,
  errorInfo,
  className = ''
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={htmlFor} className='text-sm font-semibold text-slate-700'>
        {labelText}
      </label>
      {children}
      {errorInfo?.message && (
        <span className='text-xs font-medium text-red-500 mt-0.5 animate-fadeIn'>
          {errorInfo.message}
        </span>
      )}
    </div>
  )
}
