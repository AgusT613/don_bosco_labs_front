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
    <div className='flex gap-3 sm:gap-6 max-w-2xl w-full'>
      <div className='flex flex-col items-center flex-shrink-0'>
        <div className='p-2 sm:p-3 bg-blue-100 text-blue-600 rounded-full shadow-sm'>
          {children}
        </div>
        {!timeLineReachEnd && <div className='w-0.5 flex-1 min-h-[3.5rem] sm:min-h-[4rem] bg-slate-300 my-1' />}
      </div>
      <div className='flex flex-col pb-6 sm:pb-8'>
        <h4 className='text-base sm:text-xl font-bold text-slate-800 leading-snug'>{title}</h4>
        <p className='text-slate-600 mt-1 text-xs sm:text-base leading-relaxed'>{textDescription}</p>
        {timeTextDescription && (
          <span className='text-[10px] sm:text-xs text-blue-600 font-semibold mt-1'>{timeTextDescription}</span>
        )}
      </div>
    </div>
  )
}
