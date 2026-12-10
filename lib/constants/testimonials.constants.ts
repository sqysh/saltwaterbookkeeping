export interface Testimonial {
  id: string
  customerName: string
  feedback: string
  rating: number
}

// Exported from the old Railway database before it was deleted (only visible testimonials existed)
export const testimonialsData: Testimonial[] = [
  {
    id: 'cm7htbh370000142ibmydalhi',
    customerName: 'Kelly Stevens - Photographer',
    feedback:
      "Working with Pam is wonderful! I feel completely at ease knowing that everything is being handled. Pam is professional and thorough, and I'm so grateful for her expertise! I finally feel like the financial side of my business is organized and attended to.",
    rating: 5
  }
]
