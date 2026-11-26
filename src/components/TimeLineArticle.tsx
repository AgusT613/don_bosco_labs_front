import React from 'react'

interface TimeLineArticleProps {
  title: string
  textDescription: string
  timeTextDescription?: string
  timeLineReachEnd?: boolean
  children: React.ReactNode
}

export const TimeLineArticle: React.FC<TimeLineArticleProps> = ({
  title,
  textDescription,
  timeTextDescription,
  timeLineReachEnd = false,
  children
}) => {
  return (
    <div className='flex gap-6 max-w-2xl w-full'>
      <div className='flex flex-col items-center'>
        <div className='p-3 bg-blue-100 text-blue-600 rounded-full shadow-sm'>
          {children}
        </div>
        {!timeLineReachEnd && <div className='w-0.5 h-20 bg-slate-300 my-1' />}
      </div>
      <div className='flex flex-col pb-8'>
        <h4 className='text-xl font-bold text-slate-800'>{title}</h4>
        <p className='text-slate-600 mt-1'>{textDescription}</p>
        {timeTextDescription && (
          <span className='text-xs text-blue-600 font-semibold mt-1'>{timeTextDescription}</span>
        )}
      </div>
    </div>
  )
}
