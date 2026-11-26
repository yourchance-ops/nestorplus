using System;
using System.Net;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace Yourchance.Game.API.Migrations
{
    /// <inheritdoc />
    public partial class RemoveAccountsAndPlayerDetails : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // These fields were collected by the retired end-of-game form.
            // Preserve scores and all other game state, including historical snapshots.
            migrationBuilder.Sql("""
                UPDATE game_instances
                SET properties = properties - ARRAY['user_name', 'user_email', 'user_team']
                WHERE properties ?| ARRAY['user_name', 'user_email', 'user_team'];

                UPDATE game_states
                SET properties = properties - ARRAY['user_name', 'user_email', 'user_team']
                WHERE properties ?| ARRAY['user_name', 'user_email', 'user_team'];
                """);

            migrationBuilder.DropTable(
                name: "jwt_blacklists");

            migrationBuilder.DropTable(
                name: "users");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Recreate the schema only. Deleted accounts and player details cannot be restored.
            migrationBuilder.CreateTable(
                name: "jwt_blacklists",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    exp = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    jti = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_jwt_blacklists", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "users",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    current_sign_in_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    current_sign_in_ip = table.Column<IPAddress>(type: "inet", nullable: true),
                    email = table.Column<string>(type: "text", nullable: false),
                    encrypted_password = table.Column<string>(type: "text", nullable: false),
                    last_sign_in_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    last_sign_in_ip = table.Column<IPAddress>(type: "inet", nullable: true),
                    remember_created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    reset_password_sent_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    reset_password_token = table.Column<string>(type: "text", nullable: true),
                    sign_in_count = table.Column<int>(type: "integer", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_users", x => x.id);
                });

            migrationBuilder.CreateIndex(
                name: "ix_jwt_blacklists_jti",
                table: "jwt_blacklists",
                column: "jti");

            migrationBuilder.CreateIndex(
                name: "ix_users_email",
                table: "users",
                column: "email",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "ix_users_reset_password_token",
                table: "users",
                column: "reset_password_token",
                unique: true);
        }
    }
}
