import { prisma } from './prisma'
import fs from 'fs'
import path from 'path'
import bcrypt from 'bcryptjs'

const FALLBACK_DB_PATH = path.join(process.cwd(), 'prisma', 'db_fallback.json')

function hashPassword(password: string): string {
  return bcrypt.hashSync(password, 10)
}

// Course IDs
const CID_JEE = 'course-jee-mains'
const CID_NEET = 'course-neet-foundation'
const CID_BOARD = 'course-class-10-board'
const CID_SPOKEN = 'course-spoken-english'
const CID_CA = 'course-ca-foundation'

// Student IDs
const SID_AARAV = 'student-aarav-mehta'
const SID_PRIYA = 'student-priya-patel'
const SID_DEVANG = 'student-devang-joshi'

const INITIAL_DATA = {
  users: [
    {
      id: 'admin-user-id',
      name: 'EduTrack Admin',
      email: 'admin@edutrack.in',
      password: hashPassword('admin123'),
      role: 'ADMIN',
      createdAt: new Date().toISOString()
    }
  ],
  courses: [
    {
      id: CID_JEE,
      title: 'JEE Mains',
      slug: 'jee-mains',
      description: 'Comprehensive coaching for JEE Mains with weekly test series, mock exams, and customized study material for GSEB/CBSE students.',
      duration: '1 Year',
      fees: 85000.0,
      isActive: true,
      category: 'JEE',
      createdAt: new Date().toISOString()
    },
    {
      id: CID_NEET,
      title: 'NEET Foundation',
      slug: 'neet-foundation',
      description: 'Medical entrance foundation program specializing in Physics, Chemistry, and Biology. Features expert doctor guidance.',
      duration: '2 Years',
      fees: 120000.0,
      isActive: true,
      category: 'NEET',
      createdAt: new Date().toISOString()
    },
    {
      id: CID_BOARD,
      title: 'Class 10 Board',
      slug: 'class-10-board',
      description: 'High-scoring targeted batch for GSEB and CBSE Class 10 board students. Focuses on Math, Science, and English.',
      duration: '10 Months',
      fees: 45000.0,
      isActive: true,
      category: 'Board',
      createdAt: new Date().toISOString()
    },
    {
      id: CID_SPOKEN,
      title: 'Spoken English',
      slug: 'spoken-english',
      description: 'Interactive spoken English course designed for students and working professionals in Rajkot. Includes public speaking modules.',
      duration: '3 Months',
      fees: 12000.0,
      isActive: true,
      category: 'Spoken English',
      createdAt: new Date().toISOString()
    },
    {
      id: CID_CA,
      title: 'CA Foundation',
      slug: 'ca-foundation',
      description: 'Rigorous preparation for CA Foundation exams covering Accounts, Law, Math, and Economics with certified Chartered Accountants.',
      duration: '6 Months',
      fees: 35000.0,
      isActive: true,
      category: 'Board', // Or Commerce
      createdAt: new Date().toISOString()
    }
  ],
  students: [
    {
      id: SID_AARAV,
      name: 'Aarav Mehta',
      phone: '9876543210',
      email: 'aarav@gmail.com',
      address: '101, Shanti Nagar, Kalawad Road, Rajkot',
      courseId: CID_JEE,
      joinDate: new Date('2026-04-01').toISOString(),
      isActive: true
    },
    {
      id: SID_PRIYA,
      name: 'Priya Patel',
      phone: '9823456789',
      email: 'priya@yahoo.com',
      address: 'B-402, Radhe Apartments, Yagnik Road, Rajkot',
      courseId: CID_NEET,
      joinDate: new Date('2026-05-01').toISOString(),
      isActive: true
    },
    {
      id: SID_DEVANG,
      name: 'Devang Joshi',
      phone: '9908765432',
      email: 'devang@gmail.com',
      address: '22, Gokuldham, Mavdi, Rajkot',
      courseId: CID_BOARD,
      joinDate: new Date('2026-06-01').toISOString(),
      isActive: true
    }
  ],
  fees: [
    {
      id: 'fee-aarav-1',
      studentId: SID_AARAV,
      amount: 45000.0,
      dueDate: new Date('2026-04-10').toISOString(),
      paidDate: new Date('2026-04-05').toISOString(),
      status: 'PAID',
      method: 'UPI',
      receiptNo: 'REC-2026-001'
    },
    {
      id: 'fee-aarav-2',
      studentId: SID_AARAV,
      amount: 40000.0,
      dueDate: new Date('2026-09-10').toISOString(),
      paidDate: null,
      status: 'PENDING',
      method: null,
      receiptNo: null
    },
    {
      id: 'fee-priya-1',
      studentId: SID_PRIYA,
      amount: 40000.0,
      dueDate: new Date('2026-05-10').toISOString(),
      paidDate: new Date('2026-05-08').toISOString(),
      status: 'PAID',
      method: 'Bank Transfer',
      receiptNo: 'REC-2026-002'
    },
    {
      id: 'fee-priya-2',
      studentId: SID_PRIYA,
      amount: 40000.0,
      dueDate: new Date('2026-08-10').toISOString(),
      paidDate: new Date('2026-06-01').toISOString(),
      status: 'PAID',
      method: 'Cash',
      receiptNo: 'REC-2026-003'
    },
    {
      id: 'fee-priya-3',
      studentId: SID_PRIYA,
      amount: 40000.0,
      dueDate: new Date('2026-11-10').toISOString(),
      paidDate: null,
      status: 'PENDING',
      method: null,
      receiptNo: null
    },
    {
      id: 'fee-devang-1',
      studentId: SID_DEVANG,
      amount: 45000.0,
      dueDate: new Date('2026-06-05').toISOString(),
      paidDate: null,
      status: 'OVERDUE',
      method: null,
      receiptNo: null
    }
  ],
  inquiries: [
    {
      id: 'inq-1',
      name: 'Jayesh Shah',
      phone: '9898989898',
      email: 'jayesh@gmail.com',
      city: 'Rajkot',
      message: 'I want to join the morning batch for Spoken English.',
      courseId: CID_SPOKEN,
      status: 'NEW',
      createdAt: new Date('2026-06-05T10:00:00Z').toISOString()
    },
    {
      id: 'inq-2',
      name: 'Mansi Trivedi',
      phone: '9727272727',
      email: 'mansi@yahoo.com',
      city: 'Rajkot',
      message: 'Is hostel facility available for NEET aspirants coming from Morbi?',
      courseId: CID_NEET,
      status: 'CONTACTED',
      createdAt: new Date('2026-06-06T11:30:00Z').toISOString()
    },
    {
      id: 'inq-3',
      name: 'Rohan Parmar',
      phone: '9636363636',
      email: 'rohan@gmail.com',
      city: 'Rajkot',
      message: 'Interested in JEE Mains crash course.',
      courseId: CID_JEE,
      status: 'ENROLLED',
      createdAt: new Date('2026-06-07T09:15:00Z').toISOString()
    },
    {
      id: 'inq-4',
      name: 'Sneha Vyas',
      phone: '9545454545',
      email: 'sneha@gmail.com',
      city: 'Rajkot',
      message: 'Fees are slightly high. Do you offer scholarship schemes?',
      courseId: CID_CA,
      status: 'LOST',
      createdAt: new Date('2026-06-07T15:20:00Z').toISOString()
    },
    {
      id: 'inq-5',
      name: 'Hardik Vaghela',
      phone: '9434343434',
      email: 'hardik@gmail.com',
      city: 'Rajkot',
      message: 'Are weekend classes available for Spoken English?',
      courseId: CID_SPOKEN,
      status: 'NEW',
      createdAt: new Date('2026-06-08T08:00:00Z').toISOString()
    }
  ]
}

function readFallbackDb() {
  try {
    if (!fs.existsSync(FALLBACK_DB_PATH)) {
      fs.mkdirSync(path.dirname(FALLBACK_DB_PATH), { recursive: true })
      fs.writeFileSync(FALLBACK_DB_PATH, JSON.stringify(INITIAL_DATA, null, 2), 'utf-8')
      return INITIAL_DATA
    }
    const data = fs.readFileSync(FALLBACK_DB_PATH, 'utf-8')
    return JSON.parse(data)
  } catch (err) {
    console.error('Error reading fallback JSON database, returning initial mock data:', err)
    return INITIAL_DATA
  }
}

function writeFallbackDb(data: any) {
  try {
    fs.writeFileSync(FALLBACK_DB_PATH, JSON.stringify(data, null, 2), 'utf-8')
    return true
  } catch (err) {
    console.error('Error writing fallback JSON database:', err)
    return false
  }
}

let useFallback = false

export const db = {
  async init() {
    if (!prisma) {
      useFallback = true
      return
    }
    try {
      await prisma.$queryRaw`SELECT 1`
      useFallback = false
    } catch (err) {
      useFallback = true
    }
  },

  isFallbackActive() {
    return useFallback
  },

  // USERS
  users: {
    async findUnique({ where }: { where: { email: string } }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        return store.users.find((u: any) => u.email === where.email) || null
      }
      try {
        return await prisma.user.findUnique({ where })
      } catch (e) {
        useFallback = true
        return db.users.findUnique({ where })
      }
    },

    async findById(id: string): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        return store.users.find((u: any) => u.id === id) || null
      }
      try {
        return await prisma.user.findUnique({ where: { id } })
      } catch (e) {
        useFallback = true
        return db.users.findById(id)
      }
    },

    async create({ data }: { data: any }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        if (store.users.some((u: any) => u.email === data.email)) {
          throw new Error('User already exists')
        }
        const newUser = {
          id: data.id || `usr-${Date.now()}`,
          name: data.name,
          email: data.email,
          password: hashPassword(data.password),
          role: data.role || 'ADMIN',
          createdAt: new Date().toISOString()
        }
        store.users.push(newUser)
        writeFallbackDb(store)
        return newUser
      }
      try {
        const hashedPassword = hashPassword(data.password)
        return await prisma.user.create({
          data: { ...data, password: hashedPassword }
        })
      } catch (e) {
        useFallback = true
        return db.users.create({ data })
      }
    },

    async list(): Promise<any> {
      await db.init()
      if (useFallback) {
        return readFallbackDb().users
      }
      try {
        return await prisma.user.findMany({ orderBy: { createdAt: 'desc' } })
      } catch (e) {
        useFallback = true
        return db.users.list()
      }
    }
  },

  // COURSES
  courses: {
    async findMany(options?: { where?: any }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        let list = store.courses
        if (options?.where) {
          const keys = Object.keys(options.where)
          list = list.filter((item: any) => {
            return keys.every(key => {
              const val = options.where[key]
              if (typeof val === 'object' && val !== null) {
                // e.g. { equals: true }
                if ('equals' in val) return item[key] === val.equals
                return true
              }
              return item[key] === val
            })
          })
        }
        return list.map((c: any) => ({
          ...c,
          _count: {
            students: store.students.filter((s: any) => s.courseId === c.id).length,
            inquiries: store.inquiries.filter((i: any) => i.courseId === c.id).length
          }
        }))
      }
      try {
        return await prisma.course.findMany({
          where: options?.where,
          include: {
            _count: {
              select: { students: true, inquiries: true }
            }
          },
          orderBy: { createdAt: 'desc' }
        })
      } catch (e) {
        useFallback = true
        return db.courses.findMany(options)
      }
    },

    async findUnique({ where }: { where: { slug?: string; id?: string } }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        if (where.slug) {
          return store.courses.find((c: any) => c.slug === where.slug) || null
        }
        if (where.id) {
          return store.courses.find((c: any) => c.id === where.id) || null
        }
        return null
      }
      try {
        return await prisma.course.findUnique({ where })
      } catch (e) {
        useFallback = true
        return db.courses.findUnique({ where })
      }
    },

    async create({ data }: { data: any }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        const newCourse = {
          id: `crs-${Date.now()}`,
          ...data,
          isActive: data.isActive !== undefined ? data.isActive : true,
          createdAt: new Date().toISOString()
        }
        store.courses.push(newCourse)
        writeFallbackDb(store)
        return newCourse
      }
      try {
        return await prisma.course.create({ data })
      } catch (e) {
        useFallback = true
        return db.courses.create({ data })
      }
    },

    async update({ where, data }: { where: { id: string }; data: any }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        const idx = store.courses.findIndex((c: any) => c.id === where.id)
        if (idx !== -1) {
          store.courses[idx] = { ...store.courses[idx], ...data }
          writeFallbackDb(store)
          return store.courses[idx]
        }
        throw new Error('Course not found')
      }
      try {
        return await prisma.course.update({ where, data })
      } catch (e) {
        useFallback = true
        return db.courses.update({ where, data })
      }
    },

    async delete({ where }: { where: { id: string } }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        const idx = store.courses.findIndex((c: any) => c.id === where.id)
        if (idx !== -1) {
          const deleted = store.courses.splice(idx, 1)[0]
          // clean student / inquiry references
          store.students = store.students.filter((s: any) => s.courseId !== where.id)
          store.inquiries = store.inquiries.map((inq: any) => inq.courseId === where.id ? { ...inq, courseId: null } : inq)
          writeFallbackDb(store)
          return deleted
        }
        throw new Error('Course not found')
      }
      try {
        return await prisma.course.delete({ where })
      } catch (e) {
        useFallback = true
        return db.courses.delete({ where })
      }
    }
  },

  // INQUIRIES
  inquiries: {
    async findMany(options?: { where?: any }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        let list = store.inquiries
        if (options?.where) {
          const keys = Object.keys(options.where)
          list = list.filter((item: any) => {
            return keys.every(key => {
              const val = options.where[key]
              if (typeof val === 'object' && val !== null) {
                if ('equals' in val) return item[key] === val.equals
                return true
              }
              return item[key] === val
            })
          })
        }
        // sort by createdAt desc
        return list.map((inq: any) => ({
          ...inq,
          course: store.courses.find((c: any) => c.id === inq.courseId) || null
        })).sort((a: any, b: any) => b.createdAt.localeCompare(a.createdAt))
      }
      try {
        return await prisma.inquiry.findMany({
          where: options?.where,
          include: { course: true },
          orderBy: { createdAt: 'desc' }
        })
      } catch (e) {
        useFallback = true
        return db.inquiries.findMany(options)
      }
    },

    async findById(id: string): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        const inq = store.inquiries.find((i: any) => i.id === id)
        if (!inq) return null
        return {
          ...inq,
          course: store.courses.find((c: any) => c.id === inq.courseId) || null
        }
      }
      try {
        return await prisma.inquiry.findUnique({
          where: { id },
          include: { course: true }
        })
      } catch (e) {
        useFallback = true
        return db.inquiries.findById(id)
      }
    },

    async create({ data }: { data: any }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        const newInq = {
          id: `inq-${Date.now()}`,
          name: data.name,
          phone: data.phone,
          email: data.email || null,
          city: data.city || 'Rajkot',
          message: data.message || null,
          courseId: data.courseId || null,
          status: data.status || 'NEW',
          createdAt: new Date().toISOString()
        }
        store.inquiries.push(newInq)
        writeFallbackDb(store)
        return {
          ...newInq,
          course: store.courses.find((c: any) => c.id === newInq.courseId) || null
        }
      }
      try {
        return await prisma.inquiry.create({
          data,
          include: { course: true }
        })
      } catch (e) {
        useFallback = true
        return db.inquiries.create({ data })
      }
    },

    async update({ where, data }: { where: { id: string }; data: any }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        const idx = store.inquiries.findIndex((i: any) => i.id === where.id)
        if (idx !== -1) {
          store.inquiries[idx] = { ...store.inquiries[idx], ...data }
          writeFallbackDb(store)
          return {
            ...store.inquiries[idx],
            course: store.courses.find((c: any) => c.id === store.inquiries[idx].courseId) || null
          }
        }
        throw new Error('Inquiry not found')
      }
      try {
        return await prisma.inquiry.update({
          where,
          data,
          include: { course: true }
        })
      } catch (e) {
        useFallback = true
        return db.inquiries.update({ where, data })
      }
    },

    async delete({ where }: { where: { id: string } }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        const idx = store.inquiries.findIndex((i: any) => i.id === where.id)
        if (idx !== -1) {
          const deleted = store.inquiries.splice(idx, 1)[0]
          writeFallbackDb(store)
          return deleted
        }
        throw new Error('Inquiry not found')
      }
      try {
        return await prisma.inquiry.delete({ where })
      } catch (e) {
        useFallback = true
        return db.inquiries.delete({ where })
      }
    }
  },

  // STUDENTS
  students: {
    async findMany(options?: { where?: any }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        let list = store.students
        if (options?.where) {
          const keys = Object.keys(options.where)
          list = list.filter((item: any) => {
            return keys.every(key => {
              const val = options.where[key]
              if (typeof val === 'object' && val !== null) {
                if ('equals' in val) return item[key] === val.equals
                return true
              }
              return item[key] === val
            })
          })
        }
        return list.map((s: any) => ({
          ...s,
          course: store.courses.find((c: any) => c.id === s.courseId) || null,
          fees: store.fees.filter((f: any) => f.studentId === s.id)
        })).sort((a: any, b: any) => b.joinDate.localeCompare(a.joinDate))
      }
      try {
        return await prisma.student.findMany({
          where: options?.where,
          include: {
            course: true,
            fees: true
          },
          orderBy: { joinDate: 'desc' }
        })
      } catch (e) {
        useFallback = true
        return db.students.findMany(options)
      }
    },

    async findById(id: string): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        const s = store.students.find((s: any) => s.id === id)
        if (!s) return null
        return {
          ...s,
          course: store.courses.find((c: any) => c.id === s.courseId) || null,
          fees: store.fees.filter((f: any) => f.studentId === s.id)
        }
      }
      try {
        return await prisma.student.findUnique({
          where: { id },
          include: {
            course: true,
            fees: true
          }
        })
      } catch (e) {
        useFallback = true
        return db.students.findById(id)
      }
    },

    async create({ data }: { data: any }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        const newStudent = {
          id: `std-${Date.now()}`,
          name: data.name,
          phone: data.phone,
          email: data.email || null,
          address: data.address || null,
          courseId: data.courseId,
          joinDate: data.joinDate ? new Date(data.joinDate).toISOString() : new Date().toISOString(),
          isActive: data.isActive !== undefined ? data.isActive : true
        }
        store.students.push(newStudent)

        // If fees are supplied (like initial payment records), create them.
        // Otherwise create a default pending fee record.
        if (data.fees?.create) {
          const feeCreates = Array.isArray(data.fees.create) ? data.fees.create : [data.fees.create]
          feeCreates.forEach((fc: any, i: number) => {
            store.fees.push({
              id: `fee-${newStudent.id}-${i}-${Date.now()}`,
              studentId: newStudent.id,
              amount: fc.amount,
              dueDate: fc.dueDate ? new Date(fc.dueDate).toISOString() : new Date().toISOString(),
              paidDate: fc.paidDate ? new Date(fc.paidDate).toISOString() : null,
              status: fc.status || 'PENDING',
              method: fc.method || null,
              receiptNo: fc.receiptNo || null
            })
          })
        } else {
          // get course to see fees
          const course = store.courses.find((c: any) => c.id === data.courseId)
          const courseFees = course ? course.fees : 0
          store.fees.push({
            id: `fee-${newStudent.id}-${Date.now()}`,
            studentId: newStudent.id,
            amount: courseFees,
            dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days from now
            paidDate: null,
            status: 'PENDING',
            method: null,
            receiptNo: null
          })
        }

        writeFallbackDb(store)
        return {
          ...newStudent,
          course: store.courses.find((c: any) => c.id === newStudent.courseId) || null,
          fees: store.fees.filter((f: any) => f.studentId === newStudent.id)
        }
      }
      try {
        return await prisma.student.create({
          data,
          include: {
            course: true,
            fees: true
          }
        })
      } catch (e) {
        useFallback = true
        return db.students.create({ data })
      }
    },

    async update({ where, data }: { where: { id: string }; data: any }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        const idx = store.students.findIndex((s: any) => s.id === where.id)
        if (idx !== -1) {
          // Destructure to handle updates safely
          const { fees, course, ...studentUpdate } = data
          store.students[idx] = { ...store.students[idx], ...studentUpdate }
          writeFallbackDb(store)
          return {
            ...store.students[idx],
            course: store.courses.find((c: any) => c.id === store.students[idx].courseId) || null,
            fees: store.fees.filter((f: any) => f.studentId === store.students[idx].id)
          }
        }
        throw new Error('Student not found')
      }
      try {
        return await prisma.student.update({
          where,
          data,
          include: {
            course: true,
            fees: true
          }
        })
      } catch (e) {
        useFallback = true
        return db.students.update({ where, data })
      }
    }
  },

  // FEES
  fees: {
    async findMany(options?: { where?: any }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        let list = store.fees
        if (options?.where) {
          const keys = Object.keys(options.where)
          list = list.filter((item: any) => {
            return keys.every(key => {
              const val = options.where[key]
              if (typeof val === 'object' && val !== null) {
                if ('equals' in val) return item[key] === val.equals
                return true
              }
              return item[key] === val
            })
          })
        }
        // sort by dueDate desc or similar
        return list.map((f: any) => {
          const student = store.students.find((s: any) => s.id === f.studentId) || null
          return {
            ...f,
            student: student ? {
              ...student,
              course: store.courses.find((c: any) => c.id === student.courseId) || null
            } : null
          }
        }).sort((a: any, b: any) => b.dueDate.localeCompare(a.dueDate))
      }
      try {
        return await prisma.fee.findMany({
          where: options?.where,
          include: {
            student: {
              include: { course: true }
            }
          },
          orderBy: { dueDate: 'desc' }
        })
      } catch (e) {
        useFallback = true
        return db.fees.findMany(options)
      }
    },

    async create({ data }: { data: any }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        const newFee = {
          id: `fee-${Date.now()}`,
          studentId: data.studentId,
          amount: data.amount,
          dueDate: new Date(data.dueDate).toISOString(),
          paidDate: data.paidDate ? new Date(data.paidDate).toISOString() : null,
          status: data.status || 'PENDING',
          method: data.method || null,
          receiptNo: data.receiptNo || null
        }
        store.fees.push(newFee)
        writeFallbackDb(store)
        const student = store.students.find((s: any) => s.id === newFee.studentId) || null
        return {
          ...newFee,
          student: student ? {
            ...student,
            course: store.courses.find((c: any) => c.id === student.courseId) || null
          } : null
        }
      }
      try {
        return await prisma.fee.create({
          data,
          include: {
            student: {
              include: { course: true }
            }
          }
        })
      } catch (e) {
        useFallback = true
        return db.fees.create({ data })
      }
    },

    async update({ where, data }: { where: { id: string }; data: any }): Promise<any> {
      await db.init()
      if (useFallback) {
        const store = readFallbackDb()
        const idx = store.fees.findIndex((f: any) => f.id === where.id)
        if (idx !== -1) {
          store.fees[idx] = { ...store.fees[idx], ...data }
          writeFallbackDb(store)
          const student = store.students.find((s: any) => s.id === store.fees[idx].studentId) || null
          return {
            ...store.fees[idx],
            student: student ? {
              ...student,
              course: store.courses.find((c: any) => c.id === student.courseId) || null
            } : null
          }
        }
        throw new Error('Fee record not found')
      }
      try {
        return await prisma.fee.update({
          where,
          data,
          include: {
            student: {
              include: { course: true }
            }
          }
        })
      } catch (e) {
        useFallback = true
        return db.fees.update({ where, data })
      }
    }
  }
}
