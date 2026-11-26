using System.Text.Json;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Nestor.Migrations
{
    /// <inheritdoc />
    public partial class SimplifySimulatorResults : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Results",
                table: "SimulatorResults");

            migrationBuilder.AlterColumn<string>(
                name: "Type",
                table: "SimulatorResults",
                type: "character varying(8)",
                maxLength: 8,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "text");

            migrationBuilder.AlterColumn<string>(
                name: "Generator",
                table: "SimulatorResults",
                type: "character varying(20)",
                maxLength: 20,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "text");

            migrationBuilder.AddColumn<int>(
                name: "Answer",
                table: "SimulatorResults",
                type: "integer",
                nullable: true);

            migrationBuilder.AddColumn<bool>(
                name: "Correct",
                table: "SimulatorResults",
                type: "boolean",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Answer",
                table: "SimulatorResults");

            migrationBuilder.DropColumn(
                name: "Correct",
                table: "SimulatorResults");

            migrationBuilder.AlterColumn<string>(
                name: "Type",
                table: "SimulatorResults",
                type: "text",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "character varying(8)",
                oldMaxLength: 8);

            migrationBuilder.AlterColumn<string>(
                name: "Generator",
                table: "SimulatorResults",
                type: "text",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "character varying(20)",
                oldMaxLength: 20);

            migrationBuilder.AddColumn<JsonDocument>(
                name: "Results",
                table: "SimulatorResults",
                type: "jsonb",
                nullable: false);
        }
    }
}
