import { treaty } from '@elysiajs/eden'
import type { AppServer } from '../app/api/[[...slugs]]/route'

// const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'localhost:3000'
const DATABASE_URL = process.env.DATABASE_URL || 'http://localhost:3000'

const ApiFetch = treaty<AppServer>(DATABASE_URL)

export default ApiFetch