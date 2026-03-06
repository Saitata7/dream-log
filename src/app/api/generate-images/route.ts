import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json()

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json({ error: 'No prompt provided' }, { status: 400 })
    }

    const replicateToken = process.env.REPLICATE_API_TOKEN

    if (replicateToken) {
      // Production: Use Replicate Flux
      const response = await fetch('https://api.replicate.com/v1/predictions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${replicateToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          version: 'black-forest-labs/flux-1.1-pro',
          input: {
            prompt,
            aspect_ratio: '4:3',
            output_quality: 80,
            safety_tolerance: 2,
          },
        }),
      })

      if (!response.ok) {
        const err = await response.text()
        console.error('Replicate API error:', err)
        return NextResponse.json({ error: 'Image generation failed' }, { status: 500 })
      }

      let prediction = await response.json()

      while (prediction.status !== 'succeeded' && prediction.status !== 'failed') {
        await new Promise((resolve) => setTimeout(resolve, 2000))
        const pollResponse = await fetch(
          `https://api.replicate.com/v1/predictions/${prediction.id}`,
          { headers: { Authorization: `Bearer ${replicateToken}` } }
        )
        prediction = await pollResponse.json()
      }

      if (prediction.status === 'failed') {
        console.error('Image generation failed:', prediction.error)
        return NextResponse.json({ error: 'Image generation failed' }, { status: 500 })
      }

      const imageUrl = Array.isArray(prediction.output) ? prediction.output[0] : prediction.output
      return NextResponse.json({ image_url: imageUrl })
    } else {
      // Free: Use Pollinations.ai (no API key needed)
      const encodedPrompt = encodeURIComponent(prompt)
      const seed = Math.floor(Math.random() * 1000000)
      const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=800&height=600&seed=${seed}&nologo=true`

      // Verify the image URL works by making a HEAD request
      try {
        const checkRes = await fetch(imageUrl, { method: 'HEAD' })
        if (checkRes.ok) {
          return NextResponse.json({ image_url: imageUrl })
        }
      } catch {
        // If HEAD fails, still return the URL - Pollinations generates on first request
      }

      return NextResponse.json({ image_url: imageUrl })
    }
  } catch (error) {
    console.error('Image generation error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
