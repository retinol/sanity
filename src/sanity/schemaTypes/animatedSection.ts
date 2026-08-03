import { defineField, defineType } from "sanity";

export const animatedSection = defineType({
  name: "animatedSection",
  title: "Animated Section",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "animationType",
      title: "Animation type",
      type: "string",
      initialValue: "fade",
      options: {
        list: [
          { title: "Fade in", value: "fade" },
          { title: "Slide up", value: "slide" },
          { title: "Scale in", value: "scale" },
          { title: "Stagger words", value: "stagger" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "duration",
      title: "Duration (seconds)",
      type: "number",
      initialValue: 0.6,
      validation: (rule) => rule.min(0).max(10),
    }),
    defineField({
      name: "delay",
      title: "Delay (seconds)",
      type: "number",
      initialValue: 0,
      validation: (rule) => rule.min(0).max(10),
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      description: "Sections are rendered from lowest to highest order.",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "animationType" },
  },
});
