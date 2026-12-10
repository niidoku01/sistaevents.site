import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  bookings: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.string(),
    eventDate: v.string(),
    message: v.string(),
    createdAt: v.number(),
  })
    .index("by_created_at", ["createdAt"])
    .index("by_email", ["email"]),
  blockedDates: defineTable({
    eventDate: v.string(),
    reason: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_event_date", ["eventDate"])
    .index("by_created_at", ["createdAt"]),
  reviews: defineTable({
    name: v.string(),
    email: v.string(),
    event: v.string(),
    content: v.string(),
    rating: v.number(),
    approved: v.boolean(),
    consentAt: v.optional(v.number()),
    createdAt: v.number(),
  })
    .index("by_approved", ["approved"])
    .index("by_created_at", ["createdAt"])
    .index("by_email", ["email"]),
  collectionImages: defineTable({
    storageId: v.optional(v.id("_storage")),
    r2Key: v.optional(v.string()),
    url: v.optional(v.string()),
    srcset: v.optional(v.string()),
    width: v.optional(v.number()),
    height: v.optional(v.number()),
    originalName: v.string(),
    size: v.number(),
    contentType: v.string(),
    category: v.string(),
    uploadedAt: v.number(),
  })
    .index("by_category", ["category"])
    .index("by_uploaded_at", ["uploadedAt"]),
  collectionLayout: defineTable({
    category: v.string(),
    orderedIds: v.array(v.string()),
    hiddenIds: v.array(v.string()),
    updatedAt: v.number(),
  }).index("by_category", ["category"]),
  popupAds: defineTable({
    title: v.optional(v.string()),
    message: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    ctaText: v.optional(v.string()),
    ctaUrl: v.optional(v.string()),
    celebratory: v.optional(v.boolean()),
    isActive: v.boolean(),
    startsAt: v.optional(v.number()), // unix ms
    endsAt: v.optional(v.number()),   // unix ms
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_active", ["isActive"]),
});
