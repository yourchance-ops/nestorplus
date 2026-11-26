namespace Nestor.Models.Event;

public class RegisterPayload : BasePayload
{
    public enum AgeRangeEnum
    {
        SixtyFiveToSixtyNine,
        SeventyToSeventyFour,
        SeventyFiveToSeventyNine,
        EightyPlus
    }

    public enum GenderEnum
    {
        Male,
        Female,
        NotDisclosed
    }

    public enum MaxEducationLevelEnum
    {
        PrimaryEducation,
        Apprenticeship,
        SecondaryEducation,
        HigherEducation
    }

    public enum LocalityEnum
    {
        UpTo2000,
        From2000To10000,
        From10000To50000,
        Over50000
    }

    public enum DeviceEnum
    {
        Mobile,
        Tablet,
        Computer,
        NotDisclosed
    }

    public enum RegistrationMethodEnum
    {
        Independently,
        WithAssistance
    }

    public enum LivingSituationEnum
    {
        Alone,
        SharedHousehold,
        Dps,
        CareHome,
        NotDisclosed
    }

    public required AgeRangeEnum AgeRange { get; set; }
    public required GenderEnum Gender { get; set; }
    public required MaxEducationLevelEnum MaxEducationLevel { get; set; }
    public required LocalityEnum Locality { get; set; }
    public required LivingSituationEnum LivingSituation { get; set; }
    public DeviceEnum Device { get; set; } = DeviceEnum.NotDisclosed;
    public required RegistrationMethodEnum RegistrationMethod { get; set; }
}
