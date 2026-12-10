import { initBotId } from 'botid/client/core'

// Vercel BotID: invisible bot detection for the contact form. Server actions POST
// to the page they're on; submitContactForm checks the verdict with checkBotId().
initBotId({
  protect: [{ path: '/contact', method: 'POST' }]
})
