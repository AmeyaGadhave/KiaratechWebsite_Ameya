import { type SchemaTypeDefinition } from 'sanity'
import { jobType } from './schemas/job'
import { caseStudyType } from './schemas/caseStudy'
import { testimonialType } from './schemas/testimonial'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [jobType, caseStudyType, testimonialType],
}
