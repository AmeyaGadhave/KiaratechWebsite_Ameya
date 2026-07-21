import { createClient } from "next-sanity";

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder_project_id",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  useCdn: false, // Set to false for fresh data in portals
});

// Mock data fetcher for demonstration if API keys are missing
export async function getActiveJobs() {
  if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return client.fetch(`*[_type == "job" && isActive == true]`);
  }
  
  // Return mock data for UI development without actual CMS setup
  return [
    { _id: "1", title: "Senior React Engineer", department: "Technology", location: "Remote", experienceLevel: "Senior" },
    { _id: "2", title: "Cybersecurity Analyst", department: "Cybersecurity", location: "New York", experienceLevel: "Mid-Level" },
    { _id: "3", title: "Cloud Architect (AWS)", department: "Engineering", location: "London", experienceLevel: "Lead" },
  ];
}
