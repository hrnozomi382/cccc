const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')
const path = require('path')

// Environment configuration
const dev = process.env.NODE_ENV !== 'production'
const hostname = process.env.HOSTNAME || '0.0.0.0'
const port = parseInt(process.env.PORT, 10) || 3000

// Next.js configuration
const app = next({ 
  dev,
  dir: __dirname,
  conf: {
    distDir: '.next',
    generateEtags: false,
    compress: true
  }
})

const handle = app.getRequestHandler()

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully')
  process.exit(0)
})

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully')
  process.exit(0)
})

// Start server
app.prepare().then(() => {
  const server = createServer(async (req, res) => {
    try {
      // Security headers
      res.setHeader('X-Powered-By', 'Next.js')
      res.setHeader('X-Frame-Options', 'DENY')
      res.setHeader('X-Content-Type-Options', 'nosniff')
      
      const parsedUrl = parse(req.url, true)
      const { pathname, query } = parsedUrl

      // Handle static files
      if (pathname.startsWith('/_next/') || pathname.startsWith('/static/')) {
        await handle(req, res, parsedUrl)
        return
      }

      // Handle API routes and pages
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('Internal Server Error')
    }
  })

  server.listen(port, hostname, (err) => {
    if (err) {
      console.error('Failed to start server:', err)
      process.exit(1)
    }
    console.log(`> Server ready on http://${hostname}:${port}`)
    console.log(`> Environment: ${process.env.NODE_ENV || 'development'}`)
    console.log(`> Process ID: ${process.pid}`)
  })

  // Handle server errors
  server.on('error', (err) => {
    console.error('Server error:', err)
  })

}).catch((ex) => {
  console.error('Failed to start application:', ex)
  process.exit(1)
})