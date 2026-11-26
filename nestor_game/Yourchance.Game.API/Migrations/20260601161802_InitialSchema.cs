using System;
using System.Net;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace Yourchance.Game.API.Migrations
{
    /// <inheritdoc />
    public partial class InitialSchema : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "game_definitions",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    name = table.Column<string>(type: "text", nullable: true),
                    properties = table.Column<string>(type: "jsonb", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_game_definitions", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "jwt_blacklists",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    jti = table.Column<string>(type: "text", nullable: false),
                    exp = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_jwt_blacklists", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "knowledge_questions",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    type = table.Column<string>(type: "text", nullable: true),
                    name = table.Column<string>(type: "text", nullable: true),
                    properties = table.Column<string>(type: "jsonb", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_knowledge_questions", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "sessions",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    session_id = table.Column<string>(type: "text", nullable: false),
                    data = table.Column<string>(type: "text", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_sessions", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "tags",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    source_type = table.Column<string>(type: "text", nullable: true),
                    source_id = table.Column<long>(type: "bigint", nullable: true),
                    name = table.Column<string>(type: "text", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_tags", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "transition_hooks",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_transition_hooks", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "users",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    email = table.Column<string>(type: "text", nullable: false),
                    encrypted_password = table.Column<string>(type: "text", nullable: false),
                    reset_password_token = table.Column<string>(type: "text", nullable: true),
                    reset_password_sent_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    remember_created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    sign_in_count = table.Column<int>(type: "integer", nullable: false),
                    current_sign_in_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    last_sign_in_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    current_sign_in_ip = table.Column<IPAddress>(type: "inet", nullable: true),
                    last_sign_in_ip = table.Column<IPAddress>(type: "inet", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_users", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "game_events",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    type = table.Column<string>(type: "text", nullable: true),
                    kind = table.Column<int>(type: "integer", nullable: true),
                    properties = table.Column<string>(type: "jsonb", nullable: true),
                    game_definition_id = table.Column<long>(type: "bigint", nullable: false),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_game_events", x => x.id);
                    table.ForeignKey(
                        name: "fk_game_events_game_definitions_game_definition_id",
                        column: x => x.game_definition_id,
                        principalTable: "game_definitions",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "game_nodes",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    game_definition_id = table.Column<long>(type: "bigint", nullable: false),
                    type = table.Column<string>(type: "text", nullable: true),
                    properties = table.Column<string>(type: "jsonb", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_game_nodes", x => x.id);
                    table.ForeignKey(
                        name: "fk_game_nodes_game_definitions_game_definition_id",
                        column: x => x.game_definition_id,
                        principalTable: "game_definitions",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "knowledge_question_options",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    knowledge_question_id = table.Column<long>(type: "bigint", nullable: false),
                    text = table.Column<string>(type: "text", nullable: true),
                    properties = table.Column<string>(type: "jsonb", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_knowledge_question_options", x => x.id);
                    table.ForeignKey(
                        name: "fk_knowledge_question_options_knowledge_questions_knowledge_qu",
                        column: x => x.knowledge_question_id,
                        principalTable: "knowledge_questions",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "game_instances",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    game_definition_id = table.Column<long>(type: "bigint", nullable: false),
                    current_node_id = table.Column<long>(type: "bigint", nullable: true),
                    properties = table.Column<string>(type: "jsonb", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_game_instances", x => x.id);
                    table.ForeignKey(
                        name: "fk_game_instances_game_definitions_game_definition_id",
                        column: x => x.game_definition_id,
                        principalTable: "game_definitions",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "fk_game_instances_game_nodes_current_node_id",
                        column: x => x.current_node_id,
                        principalTable: "game_nodes",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "game_transitions",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    game_definition_id = table.Column<long>(type: "bigint", nullable: false),
                    from_id = table.Column<long>(type: "bigint", nullable: true),
                    to_id = table.Column<long>(type: "bigint", nullable: true),
                    name = table.Column<string>(type: "text", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_game_transitions", x => x.id);
                    table.ForeignKey(
                        name: "fk_game_transitions_game_definitions_game_definition_id",
                        column: x => x.game_definition_id,
                        principalTable: "game_definitions",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "fk_game_transitions_game_nodes_from_id",
                        column: x => x.from_id,
                        principalTable: "game_nodes",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "fk_game_transitions_game_nodes_to_id",
                        column: x => x.to_id,
                        principalTable: "game_nodes",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "game_answers",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    game_instance_id = table.Column<long>(type: "bigint", nullable: false),
                    game_node_id = table.Column<long>(type: "bigint", nullable: false),
                    knowledge_question_id = table.Column<long>(type: "bigint", nullable: false),
                    knowledge_question_option_id = table.Column<long>(type: "bigint", nullable: true),
                    properties = table.Column<string>(type: "jsonb", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_game_answers", x => x.id);
                    table.ForeignKey(
                        name: "fk_game_answers_game_instances_game_instance_id",
                        column: x => x.game_instance_id,
                        principalTable: "game_instances",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "fk_game_answers_game_nodes_game_node_id",
                        column: x => x.game_node_id,
                        principalTable: "game_nodes",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "fk_game_answers_knowledge_question_options_knowledge_question_",
                        column: x => x.knowledge_question_option_id,
                        principalTable: "knowledge_question_options",
                        principalColumn: "id");
                    table.ForeignKey(
                        name: "fk_game_answers_knowledge_questions_knowledge_question_id",
                        column: x => x.knowledge_question_id,
                        principalTable: "knowledge_questions",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "game_states",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    game_instance_id = table.Column<long>(type: "bigint", nullable: false),
                    properties = table.Column<string>(type: "jsonb", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_game_states", x => x.id);
                    table.ForeignKey(
                        name: "fk_game_states_game_instances_game_instance_id",
                        column: x => x.game_instance_id,
                        principalTable: "game_instances",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "game_triggered_events",
                columns: table => new
                {
                    id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    game_instance_id = table.Column<long>(type: "bigint", nullable: false),
                    game_event_id = table.Column<long>(type: "bigint", nullable: false),
                    properties = table.Column<string>(type: "jsonb", nullable: true),
                    active = table.Column<bool>(type: "boolean", nullable: true),
                    created_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    updated_at = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("pk_game_triggered_events", x => x.id);
                    table.ForeignKey(
                        name: "fk_game_triggered_events_game_events_game_event_id",
                        column: x => x.game_event_id,
                        principalTable: "game_events",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "fk_game_triggered_events_game_instances_game_instance_id",
                        column: x => x.game_instance_id,
                        principalTable: "game_instances",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "ix_game_answers_game_instance_id",
                table: "game_answers",
                column: "game_instance_id");

            migrationBuilder.CreateIndex(
                name: "ix_game_answers_game_node_id",
                table: "game_answers",
                column: "game_node_id");

            migrationBuilder.CreateIndex(
                name: "ix_game_answers_knowledge_question_id",
                table: "game_answers",
                column: "knowledge_question_id");

            migrationBuilder.CreateIndex(
                name: "ix_game_answers_knowledge_question_option_id",
                table: "game_answers",
                column: "knowledge_question_option_id");

            migrationBuilder.CreateIndex(
                name: "ix_game_events_game_definition_id",
                table: "game_events",
                column: "game_definition_id");

            migrationBuilder.CreateIndex(
                name: "ix_game_instances_current_node_id",
                table: "game_instances",
                column: "current_node_id");

            migrationBuilder.CreateIndex(
                name: "ix_game_instances_game_definition_id",
                table: "game_instances",
                column: "game_definition_id");

            migrationBuilder.CreateIndex(
                name: "ix_game_nodes_game_definition_id",
                table: "game_nodes",
                column: "game_definition_id");

            migrationBuilder.CreateIndex(
                name: "ix_game_states_game_instance_id",
                table: "game_states",
                column: "game_instance_id");

            migrationBuilder.CreateIndex(
                name: "ix_game_transitions_from_id",
                table: "game_transitions",
                column: "from_id");

            migrationBuilder.CreateIndex(
                name: "ix_game_transitions_game_definition_id",
                table: "game_transitions",
                column: "game_definition_id");

            migrationBuilder.CreateIndex(
                name: "ix_game_transitions_to_id",
                table: "game_transitions",
                column: "to_id");

            migrationBuilder.CreateIndex(
                name: "ix_game_triggered_events_game_event_id",
                table: "game_triggered_events",
                column: "game_event_id");

            migrationBuilder.CreateIndex(
                name: "ix_game_triggered_events_game_instance_id",
                table: "game_triggered_events",
                column: "game_instance_id");

            migrationBuilder.CreateIndex(
                name: "ix_jwt_blacklists_jti",
                table: "jwt_blacklists",
                column: "jti");

            migrationBuilder.CreateIndex(
                name: "ix_knowledge_question_options_knowledge_question_id",
                table: "knowledge_question_options",
                column: "knowledge_question_id");

            migrationBuilder.CreateIndex(
                name: "ix_sessions_session_id",
                table: "sessions",
                column: "session_id",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "ix_sessions_updated_at",
                table: "sessions",
                column: "updated_at");

            migrationBuilder.CreateIndex(
                name: "ix_tags_name",
                table: "tags",
                column: "name");

            migrationBuilder.CreateIndex(
                name: "ix_tags_source_type",
                table: "tags",
                column: "source_type");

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

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "game_answers");

            migrationBuilder.DropTable(
                name: "game_states");

            migrationBuilder.DropTable(
                name: "game_transitions");

            migrationBuilder.DropTable(
                name: "game_triggered_events");

            migrationBuilder.DropTable(
                name: "jwt_blacklists");

            migrationBuilder.DropTable(
                name: "sessions");

            migrationBuilder.DropTable(
                name: "tags");

            migrationBuilder.DropTable(
                name: "transition_hooks");

            migrationBuilder.DropTable(
                name: "users");

            migrationBuilder.DropTable(
                name: "knowledge_question_options");

            migrationBuilder.DropTable(
                name: "game_events");

            migrationBuilder.DropTable(
                name: "game_instances");

            migrationBuilder.DropTable(
                name: "knowledge_questions");

            migrationBuilder.DropTable(
                name: "game_nodes");

            migrationBuilder.DropTable(
                name: "game_definitions");
        }
    }
}
