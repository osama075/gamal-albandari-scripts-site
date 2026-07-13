import { getStore } from "@netlify/blobs";

const ALLOWED_STATUSES = new Set(["new", "ready", "filmed"]);
const SCRIPT_COUNT = 14;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });

export default async (request, context) => {
  try {
    const id = Number(context.params.id);
    if (!Number.isInteger(id) || id < 1 || id > SCRIPT_COUNT) {
      return json({ error: "رقم السكربت غير صحيح." }, 400);
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return json({ error: "بيانات الطلب غير صحيحة." }, 400);
    }

    const status = String(body.status ?? "new");
    const notes = String(body.notes ?? "").trim().slice(0, 5000);

    if (!ALLOWED_STATUSES.has(status)) {
      return json({ error: "حالة السكربت غير صحيحة." }, 400);
    }

    const state = {
      id,
      status,
      notes,
      updatedAt: new Date().toISOString()
    };

    const store = getStore("gamal-script-states");
    await store.setJSON(`script-${id}`, state);

    return json({ state });
  } catch (error) {
    console.error("Failed to update script state", error);
    return json({ error: "تعذر حفظ التعديل حاليًا." }, 500);
  }
};

export const config = {
  path: "/api/script-states/:id",
  method: "PUT"
};
