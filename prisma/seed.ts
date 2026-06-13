import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'
import bcrypt from 'bcryptjs'

const connectionString = process.env.DATABASE_URL
if (!connectionString) {
  throw new Error('DATABASE_URL is not defined in environment variables')
}

const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Seeding database...')

  // Clean existing data
  await prisma.fee.deleteMany()
  await prisma.student.deleteMany()
  await prisma.inquiry.deleteMany()
  await prisma.course.deleteMany()
  await prisma.user.deleteMany()

  const hashedPassword = bcrypt.hashSync('admin123', 10)

  // Seed Admin
  const admin = await prisma.user.create({
    data: {
      name: 'EduTrack Admin',
      email: 'admin@edutrack.in',
      password: hashedPassword,
      role: 'ADMIN'
    }
  })
  console.log('Admin user created:', admin.email)

  // Seed Courses
  const courseJee = await prisma.course.create({
    data: {
      id: 'course-jee-mains',
      title: 'JEE Mains',
      slug: 'jee-mains',
      description: 'Comprehensive coaching for JEE Mains with weekly test series, mock exams, and customized study material for GSEB/CBSE students.',
      duration: '1 Year',
      fees: 85000.0,
      isActive: true,
      category: 'JEE'
    }
  })

  const courseNeet = await prisma.course.create({
    data: {
      id: 'course-neet-foundation',
      title: 'NEET Foundation',
      slug: 'neet-foundation',
      description: 'Medical entrance foundation program specializing in Physics, Chemistry, and Biology. Features expert doctor guidance.',
      duration: '2 Years',
      fees: 120000.0,
      isActive: true,
      category: 'NEET'
    }
  })

  const courseBoard = await prisma.course.create({
    data: {
      id: 'course-class-10-board',
      title: 'Class 10 Board',
      slug: 'class-10-board',
      description: 'High-scoring targeted batch for GSEB and CBSE Class 10 board students. Focuses on Math, Science, and English.',
      duration: '10 Months',
      fees: 45000.0,
      isActive: true,
      category: 'Board'
    }
  })

  const courseSpoken = await prisma.course.create({
    data: {
      id: 'course-spoken-english',
      title: 'Spoken English',
      slug: 'spoken-english',
      description: 'Interactive spoken English course designed for students and working professionals in Rajkot. Includes public speaking modules.',
      duration: '3 Months',
      fees: 12000.0,
      isActive: true,
      category: 'Spoken English'
    }
  })

  const courseCa = await prisma.course.create({
    data: {
      id: 'course-ca-foundation',
      title: 'CA Foundation',
      slug: 'ca-foundation',
      description: 'Rigorous preparation for CA Foundation exams covering Accounts, Law, Math, and Economics with certified Chartered Accountants.',
      duration: '6 Months',
      fees: 35000.0,
      isActive: true,
      category: 'Board'
    }
  })

  console.log('5 Courses created.')

  // Seed Students
  const stdAarav = await prisma.student.create({
    data: {
      id: 'student-aarav-mehta',
      name: 'Aarav Mehta',
      phone: '9876543210',
      email: 'aarav@gmail.com',
      address: '101, Shanti Nagar, Kalawad Road, Rajkot',
      courseId: courseJee.id,
      joinDate: new Date('2026-04-01'),
      isActive: true
    }
  })

  const stdPriya = await prisma.student.create({
    data: {
      id: 'student-priya-patel',
      name: 'Priya Patel',
      phone: '9823456789',
      email: 'priya@yahoo.com',
      address: 'B-402, Radhe Apartments, Yagnik Road, Rajkot',
      courseId: courseNeet.id,
      joinDate: new Date('2026-05-01'),
      isActive: true
    }
  })

  const stdDevang = await prisma.student.create({
    data: {
      id: 'student-devang-joshi',
      name: 'Devang Joshi',
      phone: '9908765432',
      email: 'devang@gmail.com',
      address: '22, Gokuldham, Mavdi, Rajkot',
      courseId: courseBoard.id,
      joinDate: new Date('2026-06-01'),
      isActive: true
    }
  })

  console.log('3 Students created.')

  // Seed Fees
  await prisma.fee.createMany({
    data: [
      {
        id: 'fee-aarav-1',
        studentId: stdAarav.id,
        amount: 45000.0,
        dueDate: new Date('2026-04-10'),
        paidDate: new Date('2026-04-05'),
        status: 'PAID',
        method: 'UPI',
        receiptNo: 'REC-2026-001'
      },
      {
        id: 'fee-aarav-2',
        studentId: stdAarav.id,
        amount: 40000.0,
        dueDate: new Date('2026-09-10'),
        paidDate: null,
        status: 'PENDING',
        method: null,
        receiptNo: null
      },
      {
        id: 'fee-priya-1',
        studentId: stdPriya.id,
        amount: 40000.0,
        dueDate: new Date('2026-05-10'),
        paidDate: new Date('2026-05-08'),
        status: 'PAID',
        method: 'Bank Transfer',
        receiptNo: 'REC-2026-002'
      },
      {
        id: 'fee-priya-2',
        studentId: stdPriya.id,
        amount: 40000.0,
        dueDate: new Date('2026-08-10'),
        paidDate: new Date('2026-06-01'),
        status: 'PAID',
        method: 'Cash',
        receiptNo: 'REC-2026-003'
      },
      {
        id: 'fee-priya-3',
        studentId: stdPriya.id,
        amount: 40000.0,
        dueDate: new Date('2026-11-10'),
        paidDate: null,
        status: 'PENDING',
        method: null,
        receiptNo: null
      },
      {
        id: 'fee-devang-1',
        studentId: stdDevang.id,
        amount: 45000.0,
        dueDate: new Date('2026-06-05'),
        paidDate: null,
        status: 'OVERDUE',
        method: null,
        receiptNo: null
      }
    ]
  })

  console.log('Sample Fee records created.')

  // Seed Inquiries
  await prisma.inquiry.createMany({
    data: [
      {
        id: 'inq-1',
        name: 'Jayesh Shah',
        phone: '9898989898',
        email: 'jayesh@gmail.com',
        city: 'Rajkot',
        message: 'I want to join the morning batch for Spoken English.',
        courseId: courseSpoken.id,
        status: 'NEW',
        createdAt: new Date('2026-06-05T10:00:00Z')
      },
      {
        id: 'inq-2',
        name: 'Mansi Trivedi',
        phone: '9727272727',
        email: 'mansi@yahoo.com',
        city: 'Rajkot',
        message: 'Is hostel facility available for NEET aspirants coming from Morbi?',
        courseId: courseNeet.id,
        status: 'CONTACTED',
        createdAt: new Date('2026-06-06T11:30:00Z')
      },
      {
        id: 'inq-3',
        name: 'Rohan Parmar',
        phone: '9636363636',
        email: 'rohan@gmail.com',
        city: 'Rajkot',
        message: 'Interested in JEE Mains crash course.',
        courseId: courseJee.id,
        status: 'ENROLLED',
        createdAt: new Date('2026-06-07T09:15:00Z')
      },
      {
        id: 'inq-4',
        name: 'Sneha Vyas',
        phone: '9545454545',
        email: 'sneha@gmail.com',
        city: 'Rajkot',
        message: 'Fees are slightly high. Do you offer scholarship schemes?',
        courseId: courseCa.id,
        status: 'LOST',
        createdAt: new Date('2026-06-07T15:20:00Z')
      },
      {
        id: 'inq-5',
        name: 'Hardik Vaghela',
        phone: '9434343434',
        email: 'hardik@gmail.com',
        city: 'Rajkot',
        message: 'Are weekend classes available for Spoken English?',
        courseId: courseSpoken.id,
        status: 'NEW',
        createdAt: new Date('2026-06-08T08:00:00Z')
      }
    ]
  })

  console.log('5 Inquiries created.')
  console.log('Seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('Database connection failed, seeding skipped. Fallback JSON will be used.')
    console.error(e)
    process.exit(0)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
