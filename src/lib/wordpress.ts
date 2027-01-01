import { GraphQLClient } from 'graphql-request'
import type { 
  WordPressPostsResponse, 
  WordPressPostResponse, 
  WordPressCategoriesResponse,
  WordPressPost,
  WordPressChecklist,
  WordPressChecklistsResponse,
  WordPressChecklistResponse,
  CreateChecklistInput,
  UpdateChecklistInput,
  ChecklistItem
} from '@/types/wordpress'

// Initialize GraphQL client
const endpoint = process.env.NEXT_PUBLIC_WORDPRESS_GRAPHQL_ENDPOINT || 'https://your-wordpress-site.com/graphql'

const client = new GraphQLClient(endpoint, {
  headers: {
    'Content-Type': 'application/json',
  },
  cache: 'no-store',
  next: { revalidate: 0 }
})

// GraphQL Queries
const GET_ALL_POSTS = `
  query GetAllPosts($first: Int = 100) {
    posts(first: $first, where: { orderby: { field: DATE, order: DESC } }) {
      edges {
        node {
          id
          title
          slug
          excerpt
          date
          modified
          author {
            node {
              name
              avatar {
                url
              }
            }
          }
          featuredImage {
            node {
              sourceUrl
              altText
              mediaDetails {
                width
                height
              }
            }
          }
          categories {
            nodes {
              name
              slug
            }
          }
          tags {
            nodes {
              name
              slug
            }
          }
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`

const GET_POST_BY_SLUG = `
  query GetPostBySlug($slug: String!) {
    post: postBy(slug: $slug) {
      id
      title
      slug
      content
      excerpt
      date
      modified
      author {
        node {
          name
          avatar {
            url
          }
        }
      }
      featuredImage {
        node {
          sourceUrl
          altText
          mediaDetails {
            width
            height
          }
        }
      }
      categories {
        nodes {
          name
          slug
        }
      }
      tags {
        nodes {
          name
          slug
        }
      }
    }
  }
`

const GET_CATEGORIES = `
  query GetCategories {
    categories(first: 100, where: { hideEmpty: true }) {
      nodes {
        name
        slug
        count
      }
    }
  }
`

const GET_POSTS_BY_CATEGORY = `
  query GetPostsByCategory($categorySlug: String!, $first: Int = 100) {
    posts(
      first: $first
      where: { 
        categoryName: $categorySlug
        orderby: { field: DATE, order: DESC }
      }
    ) {
      edges {
        node {
          id
          title
          slug
          excerpt
          date
          modified
          author {
            node {
              name
              avatar {
                url
              }
            }
          }
          featuredImage {
            node {
              sourceUrl
              altText
              mediaDetails {
                width
                height
              }
            }
          }
          categories {
            nodes {
              name
              slug
            }
          }
        }
      }
    }
  }
`

// API Functions
export async function getAllPosts(): Promise<WordPressPost[]> {
  try {
    const data = await client.request<WordPressPostsResponse>(GET_ALL_POSTS, { first: 100 })
    return data.posts.edges.map(edge => edge.node)
  } catch (error) {
    console.error('Error fetching posts:', error)
    return []
  }
}

export async function getPostBySlug(slug: string): Promise<WordPressPost | null> {
  try {
    const data = await client.request<WordPressPostResponse>(GET_POST_BY_SLUG, { slug })
    return data.post
  } catch (error) {
    console.error(`Error fetching post with slug ${slug}:`, error)
    return null
  }
}

export async function getCategories(): Promise<Array<{ name: string; slug: string; count: number }>> {
  try {
    const data = await client.request<WordPressCategoriesResponse>(GET_CATEGORIES)
    return data.categories.nodes
  } catch (error) {
    console.error('Error fetching categories:', error)
    return []
  }
}

export async function getPostsByCategory(categorySlug: string): Promise<WordPressPost[]> {
  try {
    const data = await client.request<WordPressPostsResponse>(GET_POSTS_BY_CATEGORY, { 
      categorySlug,
      first: 100 
    })
    return data.posts.edges.map(edge => edge.node)
  } catch (error) {
    console.error(`Error fetching posts for category ${categorySlug}:`, error)
    return []
  }
}

// Utility functions
export function calculateReadTime(content: string | undefined): string {
  if (!content) return '5 min read'
  const wordsPerMinute = 200
  const wordCount = content.split(/\s+/).length
  const minutes = Math.ceil(wordCount / wordsPerMinute)
  return `${minutes} min read`
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}
