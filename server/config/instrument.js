// instrument.js

// Import with require if you are using CommonJS
import * as Sentry from "@sentry/node";
import  { nodeProfilingIntegration }  from "@sentry/profiling-node";

// Initialize Sentry
Sentry.init({
dsn: "https://9028a89184eb8ca7ff19c8619ef11379@o4509932551929856.ingest.us.sentry.io/4509932621791232",

  integrations: [
    // Performance monitoring & profiling integration
    nodeProfilingIntegration(),
    Sentry.mongooseIntegration(),
  ],

  // Set tracesSampleRate to 1.0 to capture 100% of transactions
 // tracesSampleRate: 1.0,

  // Profiling sample rate (set to 1.0 to capture 100%)

});
Sentry.profiler.startProfiler();

Sentry.startSpan({
    name:"My first Transaction",
},()=>{
    
})

// Export Sentry instance if needed in other files
Sentry.profiler.stopProfiler();