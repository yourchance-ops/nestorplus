namespace Nestor.Models.Users;

public static class Roles
{
    public const string Admin = "Admin";
    public const string Export = "Export";
    public const string ResearchData = "ResearchData";

    public const string Backoffice = $"{Admin},{Export}";
}
