export const COURSES = [
  { name: 'B.Tech Computer Science', short: 'CSE', seats: 6 },
  { name: 'B.Tech Electronics & Communication', short: 'ECE', seats: 4 },
  { name: 'B.Tech Mechanical Engineering', short: 'Mech', seats: 4 },
  { name: 'B.Tech Civil Engineering', short: 'Civil', seats: 4 },
  { name: 'MBA (Business Administration)', short: 'MBA', seats: 4 },
  { name: 'B.Sc Computer Science', short: 'B.Sc CS', seats: 4 },
]

export const STATUSES = ['Submitted', 'Under Review', 'Shortlisted', 'Merit List', 'Admitted', 'Rejected']

export const STATUS_COLORS = {
  Submitted: '#3B82F6',
  'Under Review': '#F59E0B',
  Shortlisted: '#8B5CF6',
  'Merit List': '#06B6D4',
  Admitted: '#10B981',
  Rejected: '#EF4444',
}

export const DOCUMENTS = [
  { key: 'photo', label: 'Passport Size Photo', types: ['image/jpeg', 'image/png'], maxMB: 1, required: true },
  { key: 'signature', label: 'Signature', types: ['image/jpeg', 'image/png'], maxMB: 0.5, required: true },
  { key: 'tenth', label: '10th Marksheet', types: ['application/pdf', 'image/jpeg', 'image/png'], maxMB: 5, required: true },
  { key: 'twelfth', label: '12th Marksheet', types: ['application/pdf', 'image/jpeg', 'image/png'], maxMB: 5, required: true },
  { key: 'tc', label: 'Transfer Certificate', types: ['application/pdf', 'image/jpeg', 'image/png'], maxMB: 5, required: false },
  { key: 'identity', label: 'Identity Proof', types: ['application/pdf', 'image/jpeg', 'image/png'], maxMB: 5, required: true },
]

export const GENDERS = ['Female', 'Male', 'Other', 'Prefer not to say']
export const STATES = ['Andhra Pradesh', 'Delhi', 'Gujarat', 'Karnataka', 'Kerala', 'Maharashtra', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal', 'Other']
export const YEARS = ['2027-28', '2026-27']

const NAMES = ['Aarav Sharma', 'Diya Nair', 'Rohan Shetty', 'Ananya Rao', 'Vikram Iyer', 'Sneha Patil', 'Arjun Reddy', 'Meera Pillai', 'Karthik Hegde', 'Priya Menon', 'Rahul Verma', 'Ishita Das', 'Nikhil Bhat', 'Kavya Gowda', 'Aditya Joshi', 'Pooja Kamath', 'Siddharth Jain', 'Neha Kulkarni', 'Varun Prabhu', 'Lakshmi Suresh', 'Harsh Agarwal', 'Shreya Ghosh', 'Manoj Kumar', 'Tanvi Desai', 'Akash Naik', 'Riya Kapoor', 'Pranav Acharya', 'Divya Mathew', 'Yash Mehta', 'Nandini Shenoy', 'Abhishek Singh', 'Swathi Krishnan', 'Deepak Poojary', 'Anjali Gupta', 'Sanjay Pai', 'Bhavana Shastry', 'Gautam Sinha', 'Aishwarya Ballal', 'Ritesh Chavan', 'Sahana Murthy', 'Kiran Dsouza', 'Farhan Ali']
const CITIES = [['Mangaluru', 'Karnataka'], ['Bengaluru', 'Karnataka'], ['Kochi', 'Kerala'], ['Chennai', 'Tamil Nadu'], ['Pune', 'Maharashtra'], ['Hyderabad', 'Telangana']]
const PLAN = ['Submitted', 'Under Review', 'Shortlisted', 'Admitted', 'Submitted', 'Merit List', 'Rejected', 'Under Review', 'Shortlisted', 'Admitted', 'Submitted']

// Uneven monthly intake and course demand, so the charts look like a real admission cycle.
const PER_MONTH = [4, 5, 6, 7, 9, 11] // July to December
const DEMAND = [0, 1, 0, 4, 2, 0, 5, 1, 0, 3, 4, 1, 5]
const DATES = PER_MONTH.flatMap((count, m) =>
  Array.from({ length: count }, (_, i) => `2026-${String(7 + m).padStart(2, '0')}-${String(2 + Math.floor((i * 26) / count)).padStart(2, '0')}`),
)

const pad = (n) => String(n).padStart(2, '0')

export function createApplications() {
  return NAMES.map((name, i) => {
    const [city, state] = CITIES[i % CITIES.length]
    const date = DATES[i]
    const status = PLAN[i % PLAN.length]
    const docs = Object.fromEntries(
      DOCUMENTS.filter((d) => d.required).map((d) => [
        d.key,
        { name: `${d.key}_${name.split(' ')[0].toLowerCase()}.${d.types[0] === 'application/pdf' ? 'pdf' : 'jpg'}`, size: 120000 + i * 1500, type: d.types[0] },
      ]),
    )
    return {
      id: `ADM-2026-${pad(i + 1).padStart(4, '0')}`,
      name,
      email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
      phone: `98${String(45000000 + i * 13791).padStart(8, '0')}`,
      dob: `200${7 + (i % 2)}-${pad(1 + (i % 12))}-${pad(1 + (i % 27))}`,
      gender: i % 2 ? 'Female' : 'Male',
      address: `${12 + i}, College Road`,
      city,
      state,
      tenth: 65 + ((i * 17) % 34),
      twelfth: 62 + ((i * 23) % 37),
      school: ['St. Aloysius PU College', 'National Public School', 'Kendriya Vidyalaya', 'DAV Public School'][i % 4],
      year: '2027-28',
      course: COURSES[DEMAND[i % DEMAND.length]].name,
      date,
      status,
      docs,
      timeline: [
        { status: 'Submitted', date, note: 'Application submitted online' },
        ...(status === 'Submitted' ? [] : [{ status, date, note: `Status updated to ${status}` }]),
      ],
      comments: status === 'Submitted' ? [] : [{ by: 'Admissions Office', date, text: status === 'Rejected' ? 'Does not meet the cut-off for this course.' : 'Academic records checked.' }],
    }
  })
}
