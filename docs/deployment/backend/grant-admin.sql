-- Replace DOPLNTE with the exact username of the registered account.
INSERT INTO "AspNetUserRoles" ("UserId", "RoleId")
SELECT u."Id", r."Id"
FROM "AspNetUsers" AS u
CROSS JOIN "AspNetRoles" AS r
WHERE u."UserName" = 'DOPLNTE'
  AND r."Name" = 'Admin'
ON CONFLICT ("UserId", "RoleId") DO NOTHING;

-- Verify that the output lists the intended account with the Admin role.
SELECT u."UserName", r."Name"
FROM "AspNetUserRoles" AS ur
JOIN "AspNetUsers" AS u ON u."Id" = ur."UserId"
JOIN "AspNetRoles" AS r ON r."Id" = ur."RoleId"
WHERE u."UserName" = 'DOPLNTE';
