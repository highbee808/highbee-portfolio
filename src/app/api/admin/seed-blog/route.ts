import { NextResponse } from 'next/server'
import { getSupabase, isSupabaseConfigured } from '@/lib/supabase'
import blogPostsData from '../../../../../data/blog-posts.json'

export async function POST(request: Request) {
  // Simple auth check
  const authHeader = request.headers.get('authorization')
  const expectedToken = process.env.ADMIN_PASSWORD

  if (!expectedToken || authHeader !== `Bearer ${expectedToken}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      error: 'Supabase not configured',
      details: 'Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY'
    }, { status: 500 })
  }

  try {
    const supabase = getSupabase()

    // Test connection by checking if table exists
    const { error: tableError } = await supabase
      .from('blog_posts')
      .select('id')
      .limit(1)

    if (tableError) {
      return NextResponse.json({
        error: 'Database error',
        details: tableError.message,
        hint: 'Make sure the blog_posts table exists in your Supabase database'
      }, { status: 500 })
    }

    // Seed the posts from JSON
    const postsToInsert = blogPostsData.map(post => ({
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      category_color: post.categoryColor,
      date: post.date,
      read_time: post.readTime,
      cover_image: post.coverImage || null,
      content: post.content,
      published: post.published,
      featured_on_homepage: post.featuredOnHomepage || false,
      created_at: post.createdAt,
      updated_at: post.updatedAt,
    }))

    // Upsert to handle existing posts
    const { data, error: insertError } = await supabase
      .from('blog_posts')
      .upsert(postsToInsert, { onConflict: 'id' })
      .select()

    if (insertError) {
      return NextResponse.json({
        error: 'Failed to seed posts',
        details: insertError.message
      }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: `Seeded ${postsToInsert.length} blog posts`,
      posts: data?.length || postsToInsert.length
    })
  } catch (error) {
    return NextResponse.json({
      error: 'Unexpected error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}

// GET to test connection
export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization')
  const expectedToken = process.env.ADMIN_PASSWORD

  if (!expectedToken || authHeader !== `Bearer ${expectedToken}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      configured: false,
      error: 'Supabase not configured'
    }, { status: 500 })
  }

  try {
    const supabase = getSupabase()

    const { data, error } = await supabase
      .from('blog_posts')
      .select('id, title, published')
      .order('created_at', { ascending: false })

    if (error) {
      return NextResponse.json({
        configured: true,
        connected: false,
        error: error.message
      }, { status: 500 })
    }

    return NextResponse.json({
      configured: true,
      connected: true,
      postCount: data?.length || 0,
      posts: data
    })
  } catch (error) {
    return NextResponse.json({
      configured: true,
      connected: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
