import { Client } from "@notionhq/client"

export const notion = new Client({
  auth: process.env.NOTION_API_KEY,
})

export async function getInvoicePage(pageId: string) {
  const page = await notion.pages.retrieve({ page_id: pageId })
  const blocks = await notion.blocks.children.list({ block_id: pageId })
  return { page, blocks }
}
