import type { Access, FieldAccess, PayloadRequest } from "payload";

export type Role = "admin" | "editor" | "author";
const role = (req: PayloadRequest): Role | undefined => (req.user as { role?: Role } | null)?.role;

export const isAdmin: Access = ({ req }) => role(req) === "admin";
export const isEditor: Access = ({ req }) => role(req) === "admin" || role(req) === "editor";
export const isStaff: Access = ({ req }) => Boolean(req.user);
export const anyone: Access = () => true;
export const isAdminField: FieldAccess = ({ req }) => role(req) === "admin";
export const isEditorField: FieldAccess = ({ req }) => role(req) === "admin" || role(req) === "editor";

/** Public sees published docs only; logged-in users see drafts too. */
export const publishedOrStaff: Access = ({ req }) => (req.user ? true : { _status: { equals: "published" } });
