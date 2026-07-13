import { getStore } from "@netlify/blobs";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });

export default async () => {
  try {
    const store = getStore("gamal-script-states");
    const { blobs } = await store.list({ prefix: "script-" });
    const states = {};

    await Promise.all(
      blobs.map(async ({ key }) => {
        const value = await store.get(key, { type: "json", consistency: "strong" });
        if (!value || typeof value !== "object") return;
        const id = String(value.id ?? key.replace("script-", ""));
        states[id] = value;
      })
    );

    return json({ states });
  } catch (error) {
    console.error("Failed to read script states", error);
    return json({ error: "تعذر تحميل حالة السكربتات حاليًا." }, 500);
  }
};

export const config = {
  path: "/api/script-states",
  method: "GET"
};
