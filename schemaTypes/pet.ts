import {defineField, defineType} from 'sanity'

/**
 * name = 사용자 지정
 */
export const postType = defineType({
  name: "post",
  title: "Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
    }),
    defineField({
      name: "body",
      type: "array",
      of: [
        { type: "block" },
        { type: "image" },
        { type: "code" },
        {
          name: "tabSection",
          title: "Tab Section",
          type: "object",
          fields: [
            defineField({
              name: "tabs",
              title: "Tabs",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    { name: "label", type: "string", title: "Label" },
                    {
                      name: "content",
                      type: "array",
                      title: "Content",
                      of: [{ type: "block" }, { type: "image" }, { type: "code" }],
                    },
                  ],
                },
              ],
            }),
          ],
        },
      ],
    }),
  ],
});