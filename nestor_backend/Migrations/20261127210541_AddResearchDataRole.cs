using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Nestor.Migrations
{
    /// <inheritdoc />
    public partial class AddResearchDataRole : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "AspNetRoles",
                columns: new[] { "Id", "ConcurrencyStamp", "Name", "NormalizedName" },
                values: new object[] { new Guid("f61a5c69-ee48-4ad1-a373-ab98b2f697c5"), "698d07c4-fb46-4165-854d-50689c796b01", "ResearchData", "RESEARCHDATA" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: new Guid("f61a5c69-ee48-4ad1-a373-ab98b2f697c5"));
        }
    }
}
