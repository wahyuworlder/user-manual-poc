import Link from 'next/link'

interface Props {
  data: {
    id?: string
    slug?: string
    title: string
    subtitle?: string
    jobType: string
    location: string
    jobDescription: string
  }
}

const JobCard = ({ data }: Props) => {
  return (
    <>
      {/* Mobile */}
      <div className="lg:hidden w-full bg-primary-200 px-5 py-7.5 flex flex-col items-center">
        <h1 className="mb-3.5 font-bold text-[1.25rem] text-center text-primary-900">
          {data.title} {data.subtitle && <span>({data.subtitle})</span>}
        </h1>

        <p className="mb-4 font-manrope font-medium text-[0.875rem] text-center text-primary-900">
          Locations : {data.location}
        </p>
        <p className="max-w-[43.125rem] mb-4 font-manrope text-[0.875rem] text-center">
          {data.jobDescription}
        </p>
        <p className="mb-5 font-medium text-[0.875rem] text-black-2 border-1 py-1 px-4">
          {data.jobType}
        </p>
        <Link
          href={`/careers/${data.slug}`}
          className="w-full max-w-[21.875rem] py-3 font-medium text-[1.125rem] bg-primary-900 text-white text-center"
        >
          View Job
        </Link>
      </div>

      {/* Desktop */}
      <div className="relative hidden lg:block w-full flex flex-col pt-8 border-t-2 border-primary-500">
        <h1 className="mb-0.5 font-bold text-[1.5rem] text-primary-500 lg:max-w-[34rem] xl:max-w-full">
          {data.title} {data.subtitle && <span>({data.subtitle})</span>}
        </h1>
        <div className="flex flex-row gap-2 items-center">
          <p className="font-manrope text-[1.125rem] text-black-2">
            Locations : {data.location}
          </p>
        </div>
        <p className="my-6 font-manrope text-[1rem]">{data.jobDescription}</p>
        <p className="w-fit font-medium text-[1rem] bg-primary-500 py-1 px-4 text-white">
          {data.jobType}
        </p>
        <Link
          href={`/careers/${data.slug}`}
          className="absolute top-8 right-0 py-3 px-9 font-medium text-[1rem] leading-[100%] tracking-[0.015em] bg-primary-900 text-white hover:cursor-pointer hover:bg-primary-700 transition-colors duration-200"
        >
          View Job
        </Link>
      </div>
    </>
  )
}

export default JobCard
