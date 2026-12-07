import { spawn } from "node:child_process";

const srv = spawn("node", ["node_modules/next/dist/bin/next", "start", "-p", "3123", "-H", "127.0.0.1"], {
  stdio: ["ignore", "pipe", "pipe"],
});

srv.stderr.on("data", (d) => process.stderr.write(d));

let ok = false;
for (let i = 0; i < 30; i++) {
  try {
    const r1 = await fetch("http://127.0.0.1:3123/");
    if (r1.ok) {
      const html = await r1.text();
      const r2 = await fetch("http://127.0.0.1:3123/projects/project-1");
      const r3 = await fetch("http://127.0.0.1:3123/projects/project-2");
      const rImg1 = await fetch("http://127.0.0.1:3123/projects/project-1/pages/page-42.webp");
      const rImg2 = await fetch("http://127.0.0.1:3123/projects/project-1/floor-plans/plan-p36.webp");
      const rApi = await fetch("http://127.0.0.1:3123/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Test Visitor",
          phone: "9000000000",
          email: "test@example.com",
          message: "Interested in 3185 sft 4 BHK",
        }),
      });
      const apiJson = await rApi.json();
      console.log("GET / :", r1.status, "hasTitle:", html.includes("HIGH RISE PRESENTATION"), "hasGallery:", html.includes("EXPLORE THE COMPLETE PROJECT PRESENTATION"));
      console.log("GET /projects/project-1 :", r2.status);
      console.log("GET /projects/project-2 :", r3.status);
      console.log("GET page-42.webp :", rImg1.status, rImg1.headers.get("content-type"));
      console.log("GET plan-p36.webp :", rImg2.status, rImg2.headers.get("content-type"));
      console.log("POST /api/enquiry :", rApi.status, apiJson);
      ok = r1.ok && r2.ok && r3.ok && rImg1.ok && rImg2.ok && rApi.status === 201;
      break;
    }
  } catch {
    // wait for server readiness
  }
  await new Promise((r) => setTimeout(r, 500));
}

srv.kill();
process.exit(ok ? 0 : 1);
