import Elysia, { t } from "elysia";
import fileStorageCreate from "./create";
import fileStorageFindUnique from "./findUnique";
import { fileStorageFindMany } from "./findMany";
import fileStorageDelete from "./del";


const FileStorage = new Elysia({
  prefix: "/api/fileStorage",
  tags: ["FileStorage"],
})
  .post("/create", fileStorageCreate, {
    body: t.Object({
      name: t.String(),
      file: t.File(),
    }),
  })
  .get("/findUnique/:name", fileStorageFindUnique)
  .get("/findMany", fileStorageFindMany)
  .delete("/delete/:id", fileStorageDelete);

export default FileStorage;
