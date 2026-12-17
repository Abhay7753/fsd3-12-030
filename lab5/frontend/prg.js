import http from "http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootFolder = path.dirname(fileURLToPath(import.meta.url));
const port = process.env.PORT || 3000;
const contentTypes = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
};

const server = http.createServer((req, res) => {
  const requestPath = req.url === "/" ? "/index.html" : req.url;
  const filePath = path.join(rootFolder, path.normalize(requestPath).replace(/^[/\\]+/, ""));
  const extension = path.extname(filePath);

  if (!filePath.startsWith(rootFolder)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      res.writeHead(error.code === "ENOENT" ? 404 : 500, {
        "content-type": "text/plain",
      });
      res.end(error.code === "ENOENT" ? "Page not found" : "Server error");
      return;
    }

    res.writeHead(200, { "content-type": contentTypes[extension] || "application/octet-stream" });
    res.end(content);
  });
});

server.listen(port, () => {
  console.log(`Frontend is running at http://localhost:${port}`);
});


