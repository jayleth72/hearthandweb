export interface WordPressPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  date: string
  modified: string
  author: {
    node: {
      name: string
      avatar?: {
        url: string
      }
    }
  }
  featuredImage?: {
    node: {
      sourceUrl: string
      altText: string
      mediaDetails: {
        width: number
        height: number
      }
    }
  }
  categories: {
    nodes: Array<{
      name: string
      slug: string
    }>
  }
  tags?: {
    nodes: Array<{
      name: string
      slug: string
    }>
  }
}

export interface WordPressPostEdge {
  node: WordPressPost
}

export interface WordPressPostsResponse {
  posts: {
    edges: WordPressPostEdge[]
    pageInfo: {
      hasNextPage: boolean
      hasPreviousPage: boolean
      startCursor: string
      endCursor: string
    }
  }
}

export interface WordPressPostResponse {
  post: WordPressPost
}

export interface WordPressCategoriesResponse {
  categories: {
    nodes: Array<{
      name: string
      slug: string
      count: number
    }>
  }
}

// Checklist Types
export interface ChecklistItem {
  text: string
  completed: boolean
  category: string
}

export interface ChecklistACF {
  eventDate?: string
  eventTimeStart?: string
  eventTimeEnd?: string
  eventAddress?: string
  eventMapsLink?: string
  contactInfo?: string
  eventTheme?: string
  paymentStatus?: 'free' | 'need_to_pay'
  checklistItems?: ChecklistItem[]
  lastModified?: string
}

export interface WordPressChecklist {
  id: string
  databaseId: number
  title: string
  date: string
  modified: string
  checklistDetails?: ChecklistACF
}

export interface WordPressChecklistEdge {
  node: WordPressChecklist
}

export interface WordPressChecklistsResponse {
  checklists: {
    edges: WordPressChecklistEdge[]
    pageInfo: {
      hasNextPage: boolean
      hasPreviousPage: boolean
      startCursor: string
      endCursor: string
    }
  }
}

export interface WordPressChecklistResponse {
  checklist: WordPressChecklist
}

export interface CreateChecklistInput {
  title: string
  eventDate?: string
  eventTimeStart?: string
  eventTimeEnd?: string
  eventAddress?: string
  eventMapsLink?: string
  contactInfo?: string
  eventTheme?: string
  paymentStatus?: 'free' | 'need_to_pay'
  items?: ChecklistItem[]
}

export interface UpdateChecklistInput {
  id: number
  title?: string
  eventDate?: string
  eventTimeStart?: string
  eventTimeEnd?: string
  eventAddress?: string
  eventMapsLink?: string
  contactInfo?: string
  eventTheme?: string
  paymentStatus?: 'free' | 'need_to_pay'
  items?: ChecklistItem[]
}
