import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import connectDatabase from "../config/db.js";
import User from "../models/User.js";
import Category from "../models/Category.js";
import Service from "../models/Service.js";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(currentDirectory, "..", ".env") });

const seedData = async () => {
  try {
    await connectDatabase();
    const password = await bcrypt.hash("Admin@123", 10);
    await User.findOneAndUpdate(
      { email: "admin@serviceease.com" },
      { name: "ServiceEase Admin", email: "admin@serviceease.com", password, phone: "9876543210", role: "admin" },
      { upsert: true }
    );

    const categoryNames = ["Cleaning", "Plumbing", "Electrical", "Beauty", "Appliance Repair", "Painting"];
    const categories = {};
    for (const name of categoryNames) {
      categories[name] = await Category.findOneAndUpdate({ name }, { name }, { new: true, upsert: true });
    }

    const services = [
      { title: "Deep Home Cleaning", description: "A complete deep-cleaning service for your home, including kitchen and bathrooms.", category: categories.Cleaning._id, price: 1499, providerName: "CleanHome Experts" },
      { title: "Tap and Pipe Repair", description: "Quick repair for leaking taps, blocked pipes, and common plumbing problems.", category: categories.Plumbing._id, price: 499, providerName: "FixIt Plumbing" },
      { title: "Electrical Inspection", description: "Safety inspection and repair of switches, sockets, and household wiring.", category: categories.Electrical._id, price: 699, providerName: "SafeWire Services" },
      { title: "Salon at Home", description: "Convenient beauty and grooming services delivered by trained professionals.", category: categories.Beauty._id, price: 899, providerName: "Glow Care" },
      { title: "AC Service and Repair", description: "General AC servicing, filter cleaning, and common fault diagnosis.", category: categories["Appliance Repair"]._id, price: 799, providerName: "CoolCare Technicians" },
      { title: "Room Painting", description: "Interior wall painting with basic surface preparation and clean finishing.", category: categories.Painting._id, price: 2499, providerName: "BrightWalls" }
    ];
    for (const service of services) {
      await Service.findOneAndUpdate({ title: service.title }, service, { upsert: true });
    }
    console.log("Seed data added successfully");
    process.exit(0);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

seedData();
