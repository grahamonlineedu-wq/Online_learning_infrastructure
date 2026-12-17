import { db } from '@oli/db'
import { Button } from '@oli/ui'

export default async function Home() {
  const courseCount = await db.course.count()
  
  return (
    <main>
      <h1>OLI</h1>
      <p>{courseCount} courses</p>
      <Button>Get Started</Button>
    </main>
  )
}
