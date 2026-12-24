export const origin = 'https://naavieduconsulting.com'
export const brand = 'Naavi Edu Consulting'
export const pages: Record<string, [string, string]> = {
  '/': ['Education Consultants in Bengaluru', 'Naavi Edu Consulting helps schools and colleges across India train teachers, develop academic leaders, design curricula and launch new schools.'],
  '/about/': ['About Naavi Edu Consulting', 'Meet the Bengaluru education consultancy working with schools, colleges and educators on teaching quality, institutional improvement and technology.'],
  '/services/': ['Education Consulting Services for Schools & Colleges', 'Explore faculty workshops, teacher training, curriculum design, school management, leadership development and new school setup with Naavi.'],
  '/approach/': ['How We Work with Schools and Colleges', 'See how Naavi works with educators and institutional teams to understand their needs, plan improvements and support implementation.'],
  '/programmes/': ['Teacher and School Leadership Programmes', 'Explore Naavi programmes for classroom practice, new teachers, emerging school leaders, institutional reviews and school launches.'],
  '/faq/': ['Education Consulting FAQs', 'Find answers to common questions about working with Naavi, choosing a programme and arranging training for your institution.'],
  '/contact/': ['Contact Naavi Edu Consulting in Bengaluru', 'Call +91-9606981268 or email naavieduconsulting@gmail.com to discuss faculty training, school improvement or a new school in India.'],
  '/edutech/': ['Education Technology for Schools & Colleges', 'Explore Naavi EduTech solutions for academic management, faculty coordination, institutional operations and custom software development.'],
  '/services/workshops/': ['Faculty Workshops & Seminars', 'Plan a workshop for your faculty with Naavi. Choose topics for new or experienced educators and arrange in-person, online or hybrid sessions.'],
  '/services/faculty-training/': ['Teacher Training & Faculty Development', 'Build a professional development plan for your teaching team. Explore faculty training areas and the stages of the Educator Development Journey.'],
  '/services/teacher-readiness/': ['Classroom Readiness for B.Ed. Graduates', 'Help newly qualified teachers prepare for their first classroom with practical training in teaching, learner needs, assessment and school routines.'],
  '/services/curriculum/': ['Curriculum Development & Assessment Design', 'Work with Naavi on curriculum planning, teaching methods and assessment design, including support for international curricula.'],
  '/services/leadership/': ['School Leadership Development', 'Develop academic leaders who can guide teachers, manage teams and improve school culture through the Naavi Leadership Programme.'],
  '/services/school-improvement/': ['School Improvement & Operations', 'Use the Naavi Institutional Health Check to identify priorities for academic quality, staff performance and day-to-day school operations.'],
  '/services/school-setup/': ['New School Setup & Institutional Transformation', 'Plan a school launch with help on strategy, academics, staffing, infrastructure and operations, or develop a roadmap for an existing institution.'],
}
export function metadata(path: string) {
  const [label, description] = pages[path]
  const title = label.includes(brand) ? label : label + ' | ' + brand
  return { title, description, url: origin + path }
}
