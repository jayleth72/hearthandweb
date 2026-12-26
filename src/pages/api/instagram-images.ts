import type { NextApiRequest, NextApiResponse } from 'next'

interface BeholdPost {
  id: string;
  permalink?: string;
  timestamp?: string;
  caption?: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  sizes?: {
    medium?: { mediaUrl?: string };
  };
}

interface InstagramImage {
  id: string;
  media_url: string;
  caption?: string;
  permalink: string;
  timestamp: string;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const feedUrl = process.env.NEXT_PUBLIC_BEHOLD_FEED_URL

  if (!feedUrl) {
    return res.status(500).json({ error: 'Behold feed URL not configured.' })
  }

  try {
    const response = await fetch(feedUrl, {
      next: { revalidate: 3600 },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch Behold feed: ${response.status}`)
    }

    const data = await response.json()
    const allPosts: BeholdPost[] = data.posts ?? data
    const posts = allPosts.slice(0, 6)

    const images: InstagramImage[] = posts.map((post) => ({
      id: post.id,
      media_url: post.sizes?.medium?.mediaUrl ?? post.thumbnailUrl ?? post.mediaUrl ?? '',
      caption: post.caption,
      permalink: post.permalink ?? '',
      timestamp: post.timestamp ?? '',
    }))

    res.status(200).json({ images })
  } catch (error) {
    console.error('Error fetching Behold feed:', error)
    res.status(500).json({ error: 'Failed to fetch images.' })
  }
}
