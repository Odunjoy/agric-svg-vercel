import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const sampleSvg = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="neon" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#00FF66" />
      <stop offset="100%" stop-color="#0066FF" />
    </linearGradient>
  </defs>
  <circle cx="100" cy="100" r="80" fill="none" stroke="url(#neon)" stroke-width="4">
    <animate attributeName="r" values="80; 85; 80" dur="2s" repeatCount="indefinite" />
  </circle>
  <path d="M 60 100 L 90 130 L 140 70" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
    <animate attributeName="stroke-dasharray" values="0,200; 200,0" dur="2s" fill="freeze" />
  </path>
</svg>`

async function main() {
  console.log('Seeding the database with Ag-Tech workflows...')

  await prisma.workflow.deleteMany()

  const workflows = []

  // 3 Nano Banana tech workflows
  for (let i = 1; i <= 3; i++) {
    workflows.push({
      title: `Nano Banana Optimization ${i}`,
      category: 'Nano Banana',
      svgCode: sampleSvg,
      views: Math.floor(Math.random() * 1000),
      likes: Math.floor(Math.random() * 500),
    })
  }

  // 10 Smart Agriculture workflows
  for (let i = 1; i <= 10; i++) {
    workflows.push({
      title: `Smart Agriculture System ${i}`,
      category: 'Smart Agriculture',
      svgCode: sampleSvg,
      views: Math.floor(Math.random() * 1000),
      likes: Math.floor(Math.random() * 500),
    })
  }

  for (const workflow of workflows) {
    await prisma.workflow.create({ data: workflow })
  }

  console.log('Seeded 13 workflows.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
