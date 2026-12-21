import { MongoClient } from 'mongodb';
import type { ServerConfig } from './config';
import type { ValidatedEnquiry } from './validation';

let client: MongoClient | null = null;

export async function persistEnquiryIfConfigured(
  enquiry: ValidatedEnquiry,
  emailMessageId: string,
  config: ServerConfig
): Promise<boolean> {
  if (!config.mongodbUri) return false;

  if (!client) {
    client = new MongoClient(config.mongodbUri);
    await client.connect();
  }

  const db = client.db(config.mongodbDb);
  await db.collection('project_enquiries').insertOne({
    referenceId: enquiry.referenceId,
    fullName: enquiry.fullName,
    email: enquiry.email,
    phone: enquiry.phone,
    company: enquiry.company,
    country: enquiry.country,
    website: enquiry.website,
    projectTypes: enquiry.projectTypes,
    otherProjectType: enquiry.otherProjectType,
    description: enquiry.description,
    preferredTechnologies: enquiry.preferredTechnologies,
    requiredFeatures: enquiry.requiredFeatures,
    designReferences: enquiry.designReferences,
    timeline: enquiry.timeline,
    budget: enquiry.budget,
    priority: enquiry.priority,
    attachments: enquiry.attachments.map((file) => ({
      originalName: file.originalName,
      mimeType: file.mimeType,
      size: file.size,
    })),
    emailMessageId,
    createdAt: new Date(),
  });

  return true;
}
