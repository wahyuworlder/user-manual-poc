import Link from 'next/link'

const Homepage = () => {
  return (
    <div className='flex flex-col gap-4 p-4'>
      <div>Welcome to the User Manual Homepage</div>
      <Link href="/knowledge-bank">Go to AI Chatbot</Link>
      <Link href="/improver">Go to Improver</Link>
    </div>
  )
}

export default Homepage
