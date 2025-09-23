import express, { type Request, Response, NextFunction } from "express";
import { createServer } from "http";
import routes from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { createDatabaseConnection, testDatabaseConnection } from "./db";
import { getStorage, initializeStorage } from "./storage";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve static files from attached_assets directory
app.use('/attached_assets', express.static('attached_assets'));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  // Database initialization
  let useDatabaseStorage = false;
  try {
    log("Initializing database connection...");
    
    // Create database connection
    await createDatabaseConnection();
    
    // Test the connection
    await testDatabaseConnection();
    
    useDatabaseStorage = true;
    log("Database connection successful");
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown database error";
    log(`Database initialization failed: ${errorMessage}`);
    
    // In production, we want to fail fast if database is not available
    if (process.env.NODE_ENV === "production") {
      log("Exiting due to database connection failure in production mode");
      process.exit(1);
    } else {
      log("Continuing with fallback storage in development mode");
    }
  }
  
  // Initialize storage based on database availability
  initializeStorage(useDatabaseStorage);
  
  // Initialize database with sample data if using database storage
  if (useDatabaseStorage) {
    try {
      await getStorage().initializeDatabase();
      log("Database initialization completed successfully");
    } catch (error) {
      log(`Database sample data initialization failed: ${error}`);
    }
  }

  app.use(routes);
  const server = createServer(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = parseInt(process.env.PORT || '5000', 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    log(`serving on port ${port}`);
  });
})();
