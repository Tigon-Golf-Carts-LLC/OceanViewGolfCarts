import { Router } from "express";
import { z } from "zod";
import { getStorage } from "./storage";
import { insertVehicleSchema, contactFormSchema, type InsertVehicle } from "@shared/schema";
import { sendContactEmail } from "./email";

const router = Router();

// Vehicle routes
router.get("/api/vehicles", async (req, res) => {
  try {
    const { brand, category } = req.query;
    let vehicles = await getStorage().getVehicles();
    
    if (brand && typeof brand === "string") {
      vehicles = vehicles.filter(v => v.brand === brand);
    }
    
    if (category && typeof category === "string") {
      vehicles = vehicles.filter(v => v.category === category);
    }
    
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch vehicles" });
  }
});

router.get("/api/vehicles/:id", async (req, res) => {
  try {
    const vehicle = await getStorage().getVehicleById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ error: "Vehicle not found" });
    }
    res.json(vehicle);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch vehicle" });
  }
});

router.get("/api/vehicles/brand/:brand", async (req, res) => {
  try {
    const { brand } = req.params;
    const vehicles = await getStorage().getVehiclesByBrand(brand);
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch vehicles by brand" });
  }
});

router.post("/api/vehicles", async (req, res) => {
  try {
    const validatedData = insertVehicleSchema.parse(req.body) as InsertVehicle;
    const vehicle = await getStorage().createVehicle(validatedData);
    res.status(201).json(vehicle);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid vehicle data", details: error.errors });
    }
    res.status(500).json({ error: "Failed to create vehicle" });
  }
});

router.put("/api/vehicles/:id", async (req, res) => {
  try {
    const validatedData = insertVehicleSchema.partial().parse(req.body) as Partial<InsertVehicle>;
    const vehicle = await getStorage().updateVehicle(req.params.id, validatedData);
    
    if (!vehicle) {
      return res.status(404).json({ error: "Vehicle not found" });
    }
    
    res.json(vehicle);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid vehicle data", details: error.errors });
    }
    res.status(500).json({ error: "Failed to update vehicle" });
  }
});

router.delete("/api/vehicles/:id", async (req, res) => {
  try {
    const deleted = await getStorage().deleteVehicle(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Vehicle not found" });
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete vehicle" });
  }
});

// Contact form route
router.post("/api/contact", async (req, res) => {
  try {
    const validatedData = contactFormSchema.parse(req.body);
    
    // Send email with contact form data
    const emailSent = await sendContactEmail(validatedData);
    
    if (!emailSent) {
      return res.status(500).json({ 
        error: "Failed to send email. Please try again or contact us directly." 
      });
    }

    // Store the contact form data
    const success = await getStorage().submitContactForm(validatedData);
    
    res.json({ 
      success: true, 
      message: "Contact form submitted successfully. We'll get back to you soon!" 
    });
  } catch (error) {
    console.error('Contact form error:', error);
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid form data", details: error.errors });
    }
    res.status(500).json({ error: "Failed to submit contact form" });
  }
});

// SEO Routes - Serve sitemap.xml and robots.txt from public folder
router.get('/sitemap.xml', (req, res) => {
  res.set('Content-Type', 'application/xml');
  res.sendFile('sitemap.xml', { root: 'client/public' });
});

router.get('/robots.txt', (req, res) => {
  res.set('Content-Type', 'text/plain');
  res.sendFile('robots.txt', { root: 'client/public' });
});

export default router;
