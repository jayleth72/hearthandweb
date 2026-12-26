import { NextResponse } from 'next/server';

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

interface InstagramPost {
  id: string;
  media_url: string;
  caption?: string;
  permalink: string;
  timestamp: string;
}

export async function GET() {
  try {
    const feedUrl = process.env.NEXT_PUBLIC_BEHOLD_FEED_URL;

    if (!feedUrl) {
      return NextResponse.json(
        { error: 'Behold feed URL not configured' },
        { status: 500 }
      );
    }

    const response = await fetch(feedUrl, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch Behold feed: ${response.status}`);
    }

    const data = await response.json();
    const allPosts: BeholdPost[] = data.posts ?? data;
    const posts = allPosts.slice(0, 6);

    const result: InstagramPost[] = posts.map((post) => ({
      id: post.id,
      media_url: post.sizes?.medium?.mediaUrl ?? post.thumbnailUrl ?? post.mediaUrl ?? '',
      caption: post.caption,
      permalink: post.permalink ?? '',
      timestamp: post.timestamp ?? '',
    }));

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error fetching Behold feed:', error);
    return NextResponse.json(
      { error: 'Failed to fetch Instagram posts' },
      { status: 500 }
    );
  }
}
